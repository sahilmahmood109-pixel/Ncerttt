#!/usr/bin/env python3
"""
Extract page-by-page digital text and generate page-specific NEET MCQs
for all 32 rationalized NCERT Biology chapters (Class 11 & Class 12).
"""

import hashlib
import json
import os
import re
import subprocess
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
CLASS11_DIR = ROOT / "public" / "assets" / "biology-pdfs"
CLASS12_DIR = Path("/tmp/ncert-class12-pdfs")
OUT_JSON = ROOT / "public" / "data" / "pagewise-bio.json"
OUT_META_TS = ROOT / "src" / "data" / "pagewiseChaptersMeta.ts"

CLASS11_CHAPTERS = [
    (1, "kebo101-living-world.pdf", "The Living World", "Diversity in the Living World"),
    (2, "kebo102-biological-classification.pdf", "Biological Classification", "Diversity in the Living World"),
    (3, "kebo103-plant-kingdom.pdf", "Plant Kingdom", "Diversity in the Living World"),
    (4, "kebo104-animal-kingdom.pdf", "Animal Kingdom", "Diversity in the Living World"),
    (5, "kebo105-morphology-of-flowering-plants.pdf", "Morphology of Flowering Plants", "Structural Organisation in Plants and Animals"),
    (6, "kebo106-anatomy-of-flowering-plants.pdf", "Anatomy of Flowering Plants", "Structural Organisation in Plants and Animals"),
    (7, "kebo107-structural-organisation-in-animals.pdf", "Structural Organisation in Animals", "Structural Organisation in Plants and Animals"),
    (8, "kebo108-cell-the-unit-of-life.pdf", "Cell: The Unit of Life", "Cell: Structure and Functions"),
    (9, "kebo109-biomolecules.pdf", "Biomolecules", "Cell: Structure and Functions"),
    (10, "kebo110-cell-cycle-and-cell-division.pdf", "Cell Cycle and Cell Division", "Cell: Structure and Functions"),
    (11, "kebo111-photosynthesis-in-higher-plants.pdf", "Photosynthesis in Higher Plants", "Plant Physiology"),
    (12, "kebo112-respiration-in-plants.pdf", "Respiration in Plants", "Plant Physiology"),
    (13, "kebo113-plant-growth-and-development.pdf", "Plant Growth and Development", "Plant Physiology"),
    (14, "kebo114-breathing-and-exchange-of-gases.pdf", "Breathing and Exchange of Gases", "Human Physiology"),
    (15, "kebo115-body-fluids-and-circulation.pdf", "Body Fluids and Circulation", "Human Physiology"),
    (16, "kebo116-excretory-products-and-their-elimination.pdf", "Excretory Products and their Elimination", "Human Physiology"),
    (17, "kebo117-locomotion-and-movement.pdf", "Locomotion and Movement", "Human Physiology"),
    (18, "kebo118-neural-control-and-coordination.pdf", "Neural Control and Coordination", "Human Physiology"),
    (19, "kebo119-chemical-coordination-and-integration.pdf", "Chemical Coordination and Integration", "Human Physiology"),
]

CLASS12_CHAPTERS = [
    (1, "lebo101.pdf", "Sexual Reproduction in Flowering Plants", "Reproduction"),
    (2, "lebo102.pdf", "Human Reproduction", "Reproduction"),
    (3, "lebo103.pdf", "Reproductive Health", "Reproduction"),
    (4, "lebo104.pdf", "Principles of Inheritance and Variation", "Genetics and Evolution"),
    (5, "lebo105.pdf", "Molecular Basis of Inheritance", "Genetics and Evolution"),
    (6, "lebo106.pdf", "Evolution", "Genetics and Evolution"),
    (7, "lebo107.pdf", "Human Health and Disease", "Biology and Human Welfare"),
    (8, "lebo108.pdf", "Microbes in Human Welfare", "Biology and Human Welfare"),
    (9, "lebo109.pdf", "Biotechnology: Principles and Processes", "Biotechnology and Its Applications"),
    (10, "lebo110.pdf", "Biotechnology and Its Applications", "Biotechnology and Its Applications"),
    (11, "lebo111.pdf", "Organisms and Populations", "Ecology and Environment"),
    (12, "lebo112.pdf", "Ecosystem", "Ecology and Environment"),
    (13, "lebo113.pdf", "Biodiversity and Conservation", "Ecology and Environment"),
]

NOISE_LINE_RE = re.compile(
    r"^(?:Reprint\s+\d{4}-\d{2}|BIOLOGY|Rationalised\s+\d{4}-\d{2}|\d{1,3})$",
    re.IGNORECASE,
)
SECTION_HEADING_RE = re.compile(r"^\d+\.\d+(?:\.\d+)?\s+[A-Z].{2,85}$")
CHAPTER_HEADING_RE = re.compile(r"^(?:CHAPTER\s+\d+|UNIT\s+[IVX0-9]+|[A-Z][A-Z\s:,&-]{6,70})$")


def stable_seed(text: str) -> int:
    return int(hashlib.md5(text.encode("utf-8")).hexdigest()[:8], 16)


def extract_pdf_pages(pdf_path: Path) -> list[str]:
    res = subprocess.run(
        ["pdftotext", str(pdf_path), "-"],
        check=True,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    pages = res.stdout.split("\x0c")
    while pages and not pages[-1].strip():
        pages.pop()
    return pages


def detect_printed_page_num(raw_page: str) -> int | None:
    lines = [ln.strip() for ln in raw_page.splitlines() if ln.strip()]
    for ln in lines[:6] + lines[-6:]:
        if re.fullmatch(r"\d{1,3}", ln):
            val = int(ln)
            if 1 <= val <= 320:
                return val
    return None


def infer_page_numbers(raw_pages: list[str]) -> list[int]:
    detected = [detect_printed_page_num(p) for p in raw_pages]
    # Find first reliable anchor
    anchor_idx = None
    anchor_val = None
    for i, val in enumerate(detected):
        if val is not None:
            anchor_idx = i
            anchor_val = val
            break
    if anchor_idx is None or anchor_val is None:
        return list(range(1, len(raw_pages) + 1))

    result = []
    for i in range(len(raw_pages)):
        if detected[i] is not None and abs(detected[i] - (anchor_val + (i - anchor_idx))) <= 2:
            result.append(detected[i])  # type: ignore[arg-type]
        else:
            result.append(max(1, anchor_val + (i - anchor_idx)))
    return result


def clean_page_to_blocks(raw_page: str, chapter_num: int, chapter_title: str) -> tuple[str, list[dict[str, str]]]:
    raw_lines = [ln.rstrip() for ln in raw_page.splitlines()]
    cleaned_lines: list[str] = []
    for ln in raw_lines:
        s = ln.strip()
        if not s:
            cleaned_lines.append("")
            continue
        if NOISE_LINE_RE.match(s):
            continue
        if s.upper() == chapter_title.upper() and len(cleaned_lines) < 3:
            cleaned_lines.append(s)
            continue
        # Remove isolated chapter title running header on later pages
        if re.sub(r"[^A-Z]", "", s) == re.sub(r"[^A-Z]", "", chapter_title.upper()) and len(s) > 8:
            if any(x.isdigit() for x in raw_lines[:3]):
                continue
        cleaned_lines.append(s)

    blocks: list[dict[str, str]] = []
    buf: list[str] = []
    topic_title = ""

    def flush_buf():
        nonlocal buf
        if not buf:
            return
        # Join wrapped PDF lines cleanly, fixing hyphenation
        joined = ""
        for part in buf:
            if not joined:
                joined = part
            elif joined.endswith("-") and not joined.endswith(" -") and part and part[0].islower():
                joined = joined[:-1] + part
            else:
                joined += " " + part
        joined = re.sub(r"\s+", " ", joined).strip()
        if len(joined) >= 2:
            blocks.append({"type": "paragraph", "text": joined})
        buf = []

    for s in cleaned_lines:
        if not s:
            flush_buf()
            continue
        if s.upper() == "SUMMARY":
            flush_buf()
            blocks.append({"type": "section-heading", "text": "Summary"})
            if not topic_title:
                topic_title = "Chapter Summary"
            continue
        if s.upper() == "EXERCISES":
            flush_buf()
            blocks.append({"type": "section-heading", "text": "Exercises"})
            if not topic_title:
                topic_title = "NCERT Exercises"
            continue
        if SECTION_HEADING_RE.match(s):
            flush_buf()
            blocks.append({"type": "section-heading", "text": s})
            if not topic_title:
                topic_title = s
            continue
        if CHAPTER_HEADING_RE.match(s) and len(s) <= 70:
            flush_buf()
            blocks.append({"type": "chapter-heading", "text": s})
            continue
        # Otherwise accumulate paragraph line
        buf.append(s)
    flush_buf()

    if not topic_title:
        if any(b["type"] == "chapter-heading" and "CHAPTER" in b["text"].upper() for b in blocks):
            topic_title = "Chapter Intro & Contents"
        elif any(b["type"] == "chapter-heading" and "UNIT" in b["text"].upper() for b in blocks):
            topic_title = "Unit Overview"
        elif blocks:
            first_text = blocks[0]["text"]
            topic_title = (first_text[:52].rsplit(" ", 1)[0] + "...") if len(first_text) > 55 else first_text
        else:
            topic_title = f"Chapter {chapter_num} Notes"

    return topic_title, blocks


def split_sentences(blocks: list[dict[str, str]]) -> list[str]:
    sentences: list[str] = []
    for b in blocks:
        if b["type"] not in ("paragraph", "summary"):
            continue
        text = b["text"]
        # Avoid splitting on common abbreviations
        safe = re.sub(r"\b(e\.g|i\.e|etc|Fig|Dr|Prof|Sp|spp|approx)\.", r"\1<DOT>", text)
        parts = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9])", safe)
        for p in parts:
            s = p.replace("<DOT>", ".").strip()
            if 35 <= len(s) <= 240 and not s.endswith("?"):
                # Skip exercise questions or figure captions
                if re.match(r"^(?:Figure|Fig\.|Table|\d+\.\s)", s):
                    continue
                sentences.append(s)
    return sentences


def extract_chapter_terms(all_blocks: list[dict[str, str]]) -> list[str]:
    terms: list[str] = []
    seen = set()
    for b in all_blocks:
        for m in re.finditer(r"\b([A-Za-z][a-z]{4,}(?:\s+[a-z]{4,}){0,1})\b", b["text"]):
            t = m.group(1)
            tl = t.lower()
            if tl in {
                "which", "these", "those", "there", "their", "about", "between",
                "through", "because", "during", "however", "another", "other",
                "following", "organisms", "living", "process", "system", "present",
                "called", "known", "found", "different", "several", "various",
                "chapter", "figure", "table", "biology", "ncert", "class",
            }:
                continue
            if tl not in seen:
                seen.add(tl)
                terms.append(t)
    return terms


def mutate_statement_false(sentence: str) -> str | None:
    swaps = [
        (r"\bis\b", "is not"),
        (r"\bare\b", "are not"),
        (r"\bcan\b", "cannot"),
        (r"\balways\b", "never"),
        (r"\bincreases\b", "decreases"),
        (r"\bdecreases\b", "increases"),
        (r"\bhigher\b", "lower"),
        (r"\blower\b", "higher"),
        (r"\bprokaryotic\b", "eukaryotic"),
        (r"\beukaryotic\b", "prokaryotic"),
        (r"\baerobic\b", "anaerobic"),
        (r"\banaerobic\b", "aerobic"),
        (r"\bhaploid\b", "diploid"),
        (r"\bdiploid\b", "haploid"),
        (r"\bdominant\b", "recessive"),
        (r"\brecessive\b", "dominant"),
        (r"\bDNA\b", "RNA"),
        (r"\bRNA\b", "DNA"),
        (r"\bmitosis\b", "meiosis"),
        (r"\bmeiosis\b", "mitosis"),
        (r"\bxylem\b", "phloem"),
        (r"\bphloem\b", "xylem"),
    ]
    for pat, repl in swaps:
        if re.search(pat, sentence):
            mutated = re.sub(pat, repl, sentence, count=1)
            if mutated != sentence:
                return mutated
    return None


def make_numeric_distractors(num_str: str, seed: int) -> list[str] | None:
    m = re.match(r"^(\d+(?:\.\d+)?)(.*)$", num_str.strip())
    if not m:
        return None
    val = float(m.group(1))
    suffix = m.group(2)
    is_int = "." not in m.group(1) and val >= 2
    if val <= 0:
        return None
    candidates = []
    factors = [0.5, 1.5, 2.0, 0.25, 3.0] if val < 20 else [0.5, 0.8, 1.25, 1.5, 2.0]
    for idx, f in enumerate(factors):
        nv = val * f
        if is_int:
            iv = max(1, int(round(nv)))
            if iv == int(val):
                iv += idx + 1
            s = f"{iv}{suffix}"
        else:
            s = f"{nv:.1f}{suffix}"
        if s != num_str.strip() and s not in candidates:
            candidates.append(s)
    return candidates[:3] if len(candidates) >= 3 else None


def generate_mcqs_for_page(
    chapter_id: str,
    chapter_title: str,
    page_num: int,
    blocks: list[dict[str, str]],
    chapter_terms: list[str],
) -> list[dict[str, Any]]:
    sentences = split_sentences(blocks)
    if not sentences:
        return []

    mcqs: list[dict[str, Any]] = []
    used_sentences: set[str] = set()
    seed_base = stable_seed(f"{chapter_id}:{page_num}")

    # 1. Definition / "is called" / "refers to" / "discovered by" / "composed of" MCQs
    def_patterns = [
        (r"^(.{8,65}?)\s+(?:is|are)\s+(?:defined as|called|known as|termed as)\s+(.{8,95}?)\.?$", "term_right"),
        (r"^(.{8,65}?)\s+refers to\s+(.{8,95}?)\.?$", "def_right"),
        (r"^(.{8,65}?)\s+(?:was|were)\s+(?:discovered|proposed|coined|described|introduced)\s+by\s+([A-Z][A-Za-z.\s]{3,40}?)(?:\s+in\s+\d{4})?\.?$", "scientist"),
        (r"^(.{8,65}?)\s+(?:consists? of|comprises?|is composed of)\s+(.{8,95}?)\.?$", "def_right"),
    ]

    for s in sentences:
        if len(mcqs) >= 8:
            break
        for pat, kind in def_patterns:
            m = re.match(pat, s)
            if not m:
                continue
            subj, pred = m.group(1).strip(), m.group(2).strip()
            if len(subj) < 4 or len(pred) < 4:
                continue
            if kind == "scientist":
                q_text = f"According to NCERT Page {page_num}, who discovered/proposed {subj.lower() if subj[0].islower() else subj}?"
                correct = pred
                pool = ["Ernst Mayr", "Gregor Mendel", "Charles Darwin", "Robert Hooke", "Watson and Crick", "R.H. Whittaker", "Carolus Linnaeus", "M.J. Schleiden"]
                distractors = [p for p in pool if p.lower() != correct.lower()][:3]
            elif kind == "term_right":
                q_text = f"In NCERT Page {page_num}, what is {subj}?"
                correct = pred
                distractors = [t for t in chapter_terms if t.lower() not in correct.lower() and len(t) > 5][:3]
            else:
                q_text = f"According to NCERT ({chapter_title}, p.{page_num}), {subj}:"
                correct = pred[0].upper() + pred[1:]
                distractors = []
                for other in sentences:
                    if other != s and len(other) < 110:
                        frag = other.rstrip(".")
                        if frag.lower() != correct.lower():
                            distractors.append(frag)
                        if len(distractors) == 3:
                            break
            if len(distractors) < 3:
                continue
            options = [correct] + distractors[:3]
            idx = (seed_base + len(mcqs)) % 4
            options[0], options[idx] = options[idx], options[0]
            mcqs.append({
                "id": f"{chapter_id}-p{page_num}-q{len(mcqs)+1}",
                "question": q_text,
                "options": options,
                "correctIndex": idx,
                "explanation": f"NCERT Page {page_num}: \"{s}\"",
                "ncertLineRef": f"Page {page_num}",
            })
            used_sentences.add(s)
            break

    # 2. Numerical fact MCQs
    for s in sentences:
        if len(mcqs) >= 8:
            break
        if s in used_sentences:
            continue
        m = re.search(r"\b(\d+(?:\.\d+)?\s*(?:%|million|billion|nm|mm|cm|m|kg|g|ml|L|kPa|mmHg|days|weeks|months|years|hours|S))\b", s)
        if not m:
            continue
        target = m.group(1)
        distractors = make_numeric_distractors(target, seed_base + len(mcqs))
        if not distractors:
            continue
        cloze = s.replace(target, "______", 1)
        options = [target] + distractors
        idx = (seed_base + len(mcqs) + 1) % 4
        options[0], options[idx] = options[idx], options[0]
        mcqs.append({
            "id": f"{chapter_id}-p{page_num}-q{len(mcqs)+1}",
            "question": f"Fill in the exact NCERT value (Page {page_num}): \"{cloze}\"",
            "options": options,
            "correctIndex": idx,
            "explanation": f"NCERT Page {page_num} states: \"{s}\"",
            "ncertLineRef": f"Page {page_num}",
        })
        used_sentences.add(s)

    # 3. NEET "Which of the following statements is INCORRECT / CORRECT?" MCQs
    remaining = [s for s in sentences if s not in used_sentences]
    i = 0
    while len(mcqs) < 7 and i + 2 < len(remaining):
        group = remaining[i : i + 4]
        if len(group) < 4:
            break
        mutated = None
        mut_idx = -1
        for gi, cand in enumerate(group):
            mutated = mutate_statement_false(cand)
            if mutated:
                mut_idx = gi
                break
        if mutated and mut_idx >= 0:
            options = [g.rstrip(".") for g in group]
            options[mut_idx] = mutated.rstrip(".")
            mcqs.append({
                "id": f"{chapter_id}-p{page_num}-q{len(mcqs)+1}",
                "question": f"With reference to NCERT Page {page_num} ({chapter_title}), which of the following statements is INCORRECT?",
                "options": options,
                "correctIndex": mut_idx,
                "explanation": f"Incorrect statement. NCERT Page {page_num} actually states: \"{group[mut_idx]}\"",
                "ncertLineRef": f"Page {page_num}",
            })
            for g in group:
                used_sentences.add(g)
            i += 4
        else:
            i += 1

    # 4. Key-term Cloze Recall MCQs to ensure every content page has 4-6 solid MCQs
    for s in sentences:
        if len(mcqs) >= 6:
            break
        if s in used_sentences:
            continue
        # Pick a strong biological term (len >= 7) inside the sentence
        candidates = [
            w for w in re.findall(r"\b[a-z]{7,18}\b", s)
            if w in [t.lower() for t in chapter_terms]
        ]
        if not candidates:
            continue
        target = candidates[0]
        distractors = [
            t.lower() for t in chapter_terms
            if t.lower() != target and " " not in t and len(t) >= 6
        ]
        if len(distractors) < 3:
            continue
        # Deterministic pick of 3 distractors
        start = (seed_base + len(mcqs)) % max(1, len(distractors) - 3)
        picked_dist = distractors[start : start + 3]
        if len(picked_dist) < 3:
            picked_dist = distractors[:3]
        cloze = re.sub(rf"\b{re.escape(target)}\b", "______", s, count=1)
        options = [target] + picked_dist
        idx = (seed_base + len(mcqs) + 2) % 4
        options[0], options[idx] = options[idx], options[0]
        mcqs.append({
            "id": f"{chapter_id}-p{page_num}-q{len(mcqs)+1}",
            "question": f"Complete the NCERT statement (Page {page_num}): \"{cloze}\"",
            "options": options,
            "correctIndex": idx,
            "explanation": f"NCERT Page {page_num}: \"{s}\"",
            "ncertLineRef": f"Page {page_num}",
        })
        used_sentences.add(s)

    return mcqs


def process_chapter(
    class_level: int,
    ch_num: int,
    pdf_path: Path,
    title: str,
    unit: str,
) -> dict[str, Any]:
    raw_pages = extract_pdf_pages(pdf_path)
    page_numbers = infer_page_numbers(raw_pages)
    parsed_pages = []
    all_blocks: list[dict[str, str]] = []

    for idx, (raw, pnum) in enumerate(zip(raw_pages, page_numbers), start=1):
        topic_title, blocks = clean_page_to_blocks(raw, ch_num, title)
        all_blocks.extend(blocks)
        parsed_pages.append({
            "pdfPage": idx,
            "pageNumber": pnum,
            "topicTitle": topic_title,
            "blocks": blocks,
        })

    chapter_id = f"bio-{class_level}-ch{ch_num:02d}"
    chapter_terms = extract_chapter_terms(all_blocks)

    total_mcqs = 0
    for p in parsed_pages:
        mcqs = generate_mcqs_for_page(
            chapter_id,
            title,
            p["pageNumber"],
            p["blocks"],
            chapter_terms,
        )
        p["mcqs"] = mcqs
        total_mcqs += len(mcqs)

    return {
        "id": chapter_id,
        "classLevel": class_level,
        "chapterNumber": ch_num,
        "title": title,
        "unit": unit,
        "pageCount": len(parsed_pages),
        "totalMcqs": total_mcqs,
        "startPage": parsed_pages[0]["pageNumber"] if parsed_pages else 1,
        "endPage": parsed_pages[-1]["pageNumber"] if parsed_pages else 1,
        "pages": parsed_pages,
    }


def main() -> None:
    chapters = []
    for ch_num, fname, title, unit in CLASS11_CHAPTERS:
        chapters.append(process_chapter(11, ch_num, CLASS11_DIR / fname, title, unit))
    for ch_num, fname, title, unit in CLASS12_CHAPTERS:
        chapters.append(process_chapter(12, ch_num, CLASS12_DIR / fname, title, unit))

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(chapters, f, ensure_ascii=False)

    meta_list = [
        {k: c[k] for k in ("id", "classLevel", "chapterNumber", "title", "unit", "pageCount", "totalMcqs", "startPage", "endPage")}
        for c in chapters
    ]
    with open(OUT_META_TS, "w", encoding="utf-8") as f:
        f.write("import type { PageWiseChapterMeta } from '../types/pagewise';\n\n")
        f.write("export const PAGEWISE_CHAPTERS_META: PageWiseChapterMeta[] = ")
        f.write(json.dumps(meta_list, indent=2, ensure_ascii=False))
        f.write(";\n")

    total_pages = sum(c["pageCount"] for c in chapters)
    total_mcqs = sum(c["totalMcqs"] for c in chapters)
    size_mb = OUT_JSON.stat().st_size / (1024 * 1024)
    print(f"Done! {len(chapters)} chapters, {total_pages} pages, {total_mcqs} MCQs -> {OUT_JSON} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    main()
