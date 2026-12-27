#!/usr/bin/env python3
"""
Extract page-by-page digital text and attach high-quality, NEET-relevant MCQs
for all 32 rationalized NCERT Biology chapters (Class 11 & Class 12).

Primary MCQ source: 5,584 curated NEET Biology MCQs, Assertion-Reasons, and PYQs
from the app's Biology bank, matched to the exact NCERT page by page reference
and biological keyword overlap.
Secondary fallback (only for pages with < 3 matched curated MCQs): clean,
zero-boilerplate NEET Statement I/II and factual MCQs from the page's lines.
"""

import hashlib
import json
import math
import re
import subprocess
from collections import Counter
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
CLASS11_DIR = ROOT / "public" / "assets" / "biology-pdfs"
CLASS12_DIR = Path("/tmp/ncert-class12-pdfs")
CURATED_BIO_JSON = Path("/tmp/curated_bio_qs.json")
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

STOPWORDS = {
    "the", "and", "that", "this", "with", "from", "which", "these", "those",
    "have", "has", "had", "are", "was", "were", "been", "being", "their",
    "there", "they", "them", "about", "into", "through", "during", "between",
    "following", "statement", "statements", "correct", "incorrect", "true",
    "false", "not", "both", "only", "all", "one", "two", "three", "four",
    "found", "called", "known", "such", "more", "most", "some", "many",
    "other", "also", "each", "very", "when", "where", "while", "because",
    "process", "system", "living", "organisms", "organism", "cells", "cell",
    "biology", "ncert", "page", "chapter", "select", "choose", "option",
}


def stable_seed(text: str) -> int:
    return int(hashlib.md5(text.encode("utf-8")).hexdigest()[:8], 16)


def normalize_title(t: str) -> str:
    t = t.lower().replace("&", "and")
    t = re.sub(r"[^a-z0-9\s]", " ", t)
    return re.sub(r"\s+", " ", t).strip()


def tokenize(text: str) -> list[str]:
    words = re.findall(r"[a-z]{3,}", text.lower())
    return [w for w in words if w not in STOPWORDS]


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


FIGURE_LINE_RE = re.compile(r"^(?:Figure|Fig\.?)\s+(\d+\.\d+[a-z]?)\b(.*)$", re.IGNORECASE)
TABLE_LINE_RE = re.compile(r"^(?:TABLE|Table)\s+(\d+\.\d+[a-z]?)\b(.*)$")
BARE_SECTION_NUM_RE = re.compile(r"^(\d+\.\d+(?:\.\d+)?)$")
NUM_LIST_MARKER_RE = re.compile(r"^(\d+)\.$")


def is_diagram_or_table_fragment(text: str) -> bool:
    """Detect short, non-sentence diagram labels or table cells (e.g. 'Fruit Stem Leaf', 'Mammalia')."""
    if len(text) > 75:
        return False
    # Real prose sentences usually end with . ? ! or have >= 10 words
    words = text.split()
    if len(words) >= 10:
        return False
    if text.endswith((".", "?", "!")) and len(words) >= 5:
        return False
    if SECTION_HEADING_RE.match(text) or CHAPTER_HEADING_RE.match(text):
        return False
    return True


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
        if re.sub(r"[^A-Z]", "", s) == re.sub(r"[^A-Z]", "", chapter_title.upper()) and len(s) > 8:
            if any(x.isdigit() for x in raw_lines[:3]):
                continue
        cleaned_lines.append(s)

    # Pre-merge bare section numbers ('1.2.2' + 'Genus'), split headings ('1.1 Diversity in the' + 'Living World'),
    # and bare numbered list markers ('1.' + 'Biological names...')
    merged_lines: list[str] = []
    i = 0
    while i < len(cleaned_lines):
        s = cleaned_lines[i]
        if not s:
            merged_lines.append("")
            i += 1
            continue

        # Look ahead past blank lines for bare section num or numbered marker
        if BARE_SECTION_NUM_RE.match(s) or NUM_LIST_MARKER_RE.match(s):
            j = i + 1
            while j < len(cleaned_lines) and not cleaned_lines[j]:
                j += 1
            if j < len(cleaned_lines):
                merged_lines.append(f"{s} {cleaned_lines[j]}")
                i = j + 1
                continue

        # Merge wrapped section heading line if next non-empty line is a short title continuation
        if re.match(r"^\d+\.\d+(?:\.\d+)?\s+[A-Z]", s) and len(s) < 42:
            j = i + 1
            while j < len(cleaned_lines) and not cleaned_lines[j]:
                j += 1
            if j < len(cleaned_lines) and len(cleaned_lines[j]) <= 40 and not cleaned_lines[j].endswith(".") and not re.match(r"^\d+\.", cleaned_lines[j]):
                # Check that the next line isn't a brand new paragraph
                if len(cleaned_lines[j].split()) <= 5:
                    merged_lines.append(f"{s} {cleaned_lines[j]}")
                    i = j + 1
                    continue

        merged_lines.append(s)
        i += 1

    blocks: list[dict[str, str]] = []
    buf: list[str] = []
    topic_title = ""
    in_table_zone = False

    def flush_buf():
        nonlocal buf
        if not buf:
            return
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

    for s in merged_lines:
        if not s:
            flush_buf()
            continue

        # Detect Table heading -> collapse into compact table-badge and skip vertical cell fragments
        m_tbl = TABLE_LINE_RE.match(s)
        if m_tbl:
            flush_buf()
            tbl_num = m_tbl.group(1)
            blocks.append({"type": "table-badge", "text": f"Table {tbl_num}"})
            in_table_zone = True
            continue

        # Detect Figure caption -> collapse into compact figure-badge and strip preceding diagram labels
        m_fig = FIGURE_LINE_RE.match(s)
        if m_fig:
            flush_buf()
            fig_num = m_fig.group(1)
            # Remove immediately preceding short diagram label fragments
            while blocks and blocks[-1]["type"] == "paragraph" and is_diagram_or_table_fragment(blocks[-1]["text"]):
                blocks.pop()
            blocks.append({"type": "figure-badge", "text": f"Figure {fig_num}"})
            in_table_zone = False
            continue

        if in_table_zone:
            if is_diagram_or_table_fragment(s):
                continue
            else:
                in_table_zone = False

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
            if blocks and blocks[-1]["type"] == "chapter-heading" and "CHAPTER" not in blocks[-1]["text"].upper() and "UNIT" not in blocks[-1]["text"].upper():
                blocks[-1]["text"] = f"{blocks[-1]['text']} {s}"
            else:
                blocks.append({"type": "chapter-heading", "text": s})
            continue
        buf.append(s)
    flush_buf()

    # Remove leading orphaned diagram label fragments if the page started with a figure's labels
    # (e.g. 'Flower', 'Fruit Stem Leaf', 'Node Internode' before prose)
    cleaned_blocks: list[dict[str, str]] = []
    for idx_b, b in enumerate(blocks):
        if b["type"] == "paragraph" and is_diagram_or_table_fragment(b["text"]):
            # Keep numbered list items like '1. ...' or '2. ...'
            if re.match(r"^\d+\.\s+[A-Z]", b["text"]):
                cleaned_blocks.append(b)
                continue
            # If surrounded by other fragments or before a figure-badge, drop it
            prev_frag = idx_b > 0 and blocks[idx_b - 1]["type"] == "paragraph" and is_diagram_or_table_fragment(blocks[idx_b - 1]["text"])
            next_frag = idx_b + 1 < len(blocks) and (
                blocks[idx_b + 1]["type"] == "figure-badge"
                or (blocks[idx_b + 1]["type"] == "paragraph" and is_diagram_or_table_fragment(blocks[idx_b + 1]["text"]))
            )
            if prev_frag or next_frag:
                continue
        cleaned_blocks.append(b)
    blocks = cleaned_blocks

    if not topic_title:
        if any(b["type"] == "chapter-heading" and "CHAPTER" in b["text"].upper() for b in blocks):
            topic_title = "Chapter Intro & Contents"
        elif any(b["type"] == "chapter-heading" and "UNIT" in b["text"].upper() for b in blocks):
            topic_title = "Unit Overview"
        else:
            para = next((b["text"] for b in blocks if b["type"] == "paragraph" and len(b["text"]) > 25), None)
            if para:
                topic_title = (para[:52].rsplit(" ", 1)[0] + "...") if len(para) > 55 else para
            else:
                topic_title = f"Chapter {chapter_num} Notes"

    return topic_title, blocks


def format_curated_question(q: dict[str, Any], page_num: int) -> dict[str, Any] | None:
    prompt = (q.get("prompt") or "").strip()
    assertion = (q.get("assertion") or "").strip()
    reason = (q.get("reason") or "").strip()
    options = q.get("options") or []
    if len(options) != 4 or any(not isinstance(o, str) or not o.strip() for o in options):
        return None
    # Skip diagram/image-only questions without diagrams in PageWise
    combined = f"{prompt} {assertion} {reason}".lower()
    if "[[img:" in combined or any(bad in combined for bad in ("given diagram", "given figure", "above figure", "below figure", "identify a, b, c", "labelled a, b")):
        return None

    if q.get("section") == "ar" and assertion and reason:
        q_text = f"Assertion (A): {assertion}\nReason (R): {reason}"
    else:
        if not prompt:
            return None
        q_text = prompt

    expl = (q.get("explanation") or "").strip()
    if not expl:
        expl = f"Correct answer: ({'abcd'[int(q['correctIndex'])]}) {options[int(q['correctIndex'])]}."

    return {
        "id": str(q["id"]),
        "question": q_text,
        "options": [o.strip() for o in options],
        "correctIndex": int(q["correctIndex"]),
        "explanation": expl,
        "ncertLineRef": q.get("ncertRef") or f"Page {page_num}",
    }


def split_clean_sentences(blocks: list[dict[str, str]]) -> list[str]:
    sentences: list[str] = []
    for b in blocks:
        if b["type"] not in ("paragraph", "summary"):
            continue
        text = b["text"]
        safe = re.sub(r"\b(e\.g|i\.e|etc|Fig|Dr|Prof|Sp|spp|approx)\.", r"\1<DOT>", text)
        parts = re.split(r"(?<=[.!?])\s+(?=[A-Z])", safe)
        for p in parts:
            s = p.replace("<DOT>", ".").strip()
            # Only keep complete, clean declarative sentences without PDF spacing glitches
            if 40 <= len(s) <= 200 and not s.endswith("?") and s[0].isupper():
                if re.search(r"(?:\b[a-zA-Z]\s+){3,}[a-zA-Z]\b", s):
                    continue
                if re.match(r"^(?:Figure|Fig\.|Table|\d+\.\s|In the previous|In previous|In class|In the next|Let us|You have|We shall|As scientists|In this chapter)", s, re.IGNORECASE):
                    continue
                sentences.append(s)
    return sentences


def flip_biological_fact(sentence: str) -> str | None:
    # Only clean, unambiguous biological antonyms (never mechanical "is not")
    swaps = [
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
        (r"\bmitosis\b", "meiosis"),
        (r"\bmeiosis\b", "mitosis"),
        (r"\bxylem\b", "phloem"),
        (r"\bphloem\b", "xylem"),
        (r"\bautotrophic\b", "heterotrophic"),
        (r"\bheterotrophic\b", "autotrophic"),
        (r"\bunicellular\b", "multicellular"),
        (r"\bmulticellular\b", "unicellular"),
        (r"\bmost\b", "least"),
        (r"\babsent\b", "present"),
        (r"\bpresent\b", "absent"),
        (r"\binternal\b", "external"),
        (r"\bexternal\b", "internal"),
    ]
    for pat, repl in swaps:
        if re.search(pat, sentence):
            mut = re.sub(pat, repl, sentence, count=1)
            if mut != sentence:
                return mut
    return None


def generate_clean_fallback_mcqs(
    chapter_id: str,
    page_num: int,
    blocks: list[dict[str, str]],
    needed: int,
) -> list[dict[str, Any]]:
    if needed <= 0:
        return []
    sentences = split_clean_sentences(blocks)
    if len(sentences) < 2:
        return []

    mcqs: list[dict[str, Any]] = []
    seed = stable_seed(f"{chapter_id}:{page_num}")
    used: set[int] = set()

    # Clean NEET Statement I / Statement II questions (no page boilerplate in stem)
    i = 0
    while len(mcqs) < needed and i + 1 < len(sentences):
        if i in used or (i + 1) in used:
            i += 1
            continue
        s1 = sentences[i].rstrip(".")
        s2 = sentences[i + 1].rstrip(".")

        mode = (seed + len(mcqs)) % 3
        s1_true, s2_true = True, True
        if mode == 1:
            flipped = flip_biological_fact(s1)
            if flipped:
                s1 = flipped
                s1_true = False
        elif mode == 2:
            flipped = flip_biological_fact(s2)
            if flipped:
                s2 = flipped
                s2_true = False

        if s1_true and s2_true:
            correct_idx = 0
            expl = f"Both statements are accurate NCERT facts (Page {page_num})."
        elif not s1_true and s2_true:
            correct_idx = 3
            expl = f"Statement I is incorrect (NCERT Page {page_num}: \"{sentences[i]}\"); Statement II is correct."
        else:
            correct_idx = 2
            expl = f"Statement I is correct; Statement II is incorrect (NCERT Page {page_num}: \"{sentences[i + 1]}\")."

        mcqs.append({
            "id": f"{chapter_id}-p{page_num}-s{len(mcqs)+1}",
            "question": f"Consider the following statements:\nStatement I: {s1}.\nStatement II: {s2}.\n\nChoose the correct option:",
            "options": [
                "Both Statement I and Statement II are correct",
                "Both Statement I and Statement II are incorrect",
                "Statement I is correct but Statement II is incorrect",
                "Statement I is incorrect but Statement II is correct",
            ],
            "correctIndex": correct_idx,
            "explanation": expl,
            "ncertLineRef": f"Page {page_num}",
        })
        used.add(i)
        used.add(i + 1)
        i += 2

    return mcqs


def load_curated_by_chapter() -> dict[str, list[dict[str, Any]]]:
    raw = json.loads(CURATED_BIO_JSON.read_text(encoding="utf-8"))
    by_norm_title: dict[str, list[dict[str, Any]]] = {}
    for q in raw:
        nt = normalize_title(q["chapterTitle"])
        by_norm_title.setdefault(nt, []).append(q)
    return by_norm_title


def match_curated_to_pages(
    chapter_id: str,
    chapter_title: str,
    pages: list[dict[str, Any]],
    curated_pool: list[dict[str, Any]],
) -> None:
    # Build TF-IDF-like token counters per page
    page_tokens: list[Counter[str]] = []
    doc_freq: Counter[str] = Counter()
    for p in pages:
        text = " ".join(b["text"] for b in p["blocks"])
        toks = Counter(tokenize(text))
        page_tokens.append(toks)
        for t in toks:
            doc_freq[t] += 1

    num_pages = max(1, len(pages))
    page_buckets: list[list[tuple[float, dict[str, Any]]]] = [[] for _ in pages]

    page_pyq_items: list[list[tuple[str, set[str]]]] = [[] for _ in pages]

    # Prefer curated NCERT MCQs & ARs first, then PYQs
    section_priority = {"mcq": 3, "ar": 2, "pyq": 1}

    for q in curated_pool:
        formatted = format_curated_question(q, pages[0]["pageNumber"] if pages else 1)
        if not formatted:
            continue

        # Check explicit NCERT page number match first
        ref_page = None
        m_pg = re.search(r"Pg\.?\s*(\d{1,3})", q.get("ncertRef") or "", re.IGNORECASE)
        if m_pg:
            ref_page = int(m_pg.group(1))

        q_toks = set(tokenize(f"{formatted['question']} {' '.join(formatted['options'])} {formatted['explanation']}"))
        best_idx = -1
        best_score = 0.0

        for idx, p in enumerate(pages):
            if ref_page is not None and p["pageNumber"] == ref_page:
                best_idx = idx
                best_score = 100.0
                break
            score = 0.0
            for t in q_toks:
                if t in page_tokens[idx]:
                    idf = math.log((num_pages + 1) / (doc_freq[t] + 0.5)) + 0.5
                    score += idf
            if score > best_score:
                best_score = score
                best_idx = idx

        if best_idx >= 0 and best_score >= 3.5:
            formatted["ncertLineRef"] = f"Page {pages[best_idx]['pageNumber']}"
            prio = section_priority.get(q.get("section", ""), 1) * 100 + best_score
            page_buckets[best_idx].append((prio, formatted))

            if q.get("section") == "pyq":
                ref_str = f"{q.get('ncertRef', '')} {q.get('explanation', '')}"
                found_years = [
                    y for y in re.findall(r"\b(198[89]|199\d|20[0-2]\d)\b", ref_str)
                    if 1988 <= int(y) <= 2026
                ]
                if found_years:
                    page_pyq_items[best_idx].append((found_years[0], q_toks))

    for idx, p in enumerate(pages):
        is_non_content = p["topicTitle"] in ("NCERT Exercises", "Unit Overview")
        if is_non_content:
            p["mcqs"] = []
            continue
        bucket = page_buckets[idx]
        bucket.sort(key=lambda x: -x[0])
        chosen = [item[1] for item in bucket[:8]]

        if len(chosen) < 3:
            needed = 3 - len(chosen)
            chosen.extend(generate_clean_fallback_mcqs(chapter_id, p["pageNumber"], p["blocks"], needed))

        p["mcqs"] = chosen

        # Map 1988-2026 Bio PYQs to the exact NCERT sentence on this page -> pyqTags
        pyq_list = page_pyq_items[idx]
        if not pyq_list:
            continue

        para_sents: list[tuple[int, str, set[str]]] = []
        for bi, b in enumerate(p["blocks"]):
            if b["type"] != "paragraph" or len(b["text"]) < 35:
                continue
            safe = re.sub(r"\b(e\.g|i\.e|etc|Fig|Dr|Prof|Sp|spp|approx)\.", r"\1<DOT>", b["text"])
            sents = [s.replace("<DOT>", ".").strip() for s in re.split(r"(?<=[.!?])\s+(?=[A-Z0-9])", safe)]
            for s in sents:
                if 24 <= len(s) <= 240:
                    para_sents.append((bi, s, set(tokenize(s))))

        if not para_sents:
            continue

        # For each PYQ on this page, find its single best matching sentence
        tags_by_sent: dict[tuple[int, str], set[str]] = {}
        for yr, q_toks in pyq_list:
            best_sent: tuple[int, str] | None = None
            best_ov = 0
            best_idf = 0.0
            for bi, s, s_toks in para_sents:
                shared = s_toks & q_toks
                if len(shared) < 3:
                    continue
                idf_sum = sum(math.log((num_pages + 1) / (doc_freq[t] + 0.5)) + 0.5 for t in shared)
                if len(shared) > best_ov or (len(shared) == best_ov and idf_sum > best_idf):
                    best_ov = len(shared)
                    best_idf = idf_sum
                    best_sent = (bi, s)
            if best_sent and best_idf >= 3.0:
                tags_by_sent.setdefault(best_sent, set()).add(yr)

        tags_by_block: dict[int, list[dict[str, Any]]] = {}
        for (bi, s), yr_set in tags_by_sent.items():
            sorted_yrs = sorted(yr_set, key=lambda y: int(y), reverse=True)[:3]
            tags_by_block.setdefault(bi, []).append({
                "lineText": s,
                "years": sorted_yrs,
            })

        for bi, tlist in tags_by_block.items():
            p["blocks"][bi]["pyqTags"] = tlist


def process_chapter(
    class_level: int,
    ch_num: int,
    pdf_path: Path,
    title: str,
    unit: str,
    curated_by_title: dict[str, list[dict[str, Any]]],
) -> dict[str, Any]:
    raw_pages = extract_pdf_pages(pdf_path)
    page_numbers = infer_page_numbers(raw_pages)
    parsed_pages = []

    for idx, (raw, pnum) in enumerate(zip(raw_pages, page_numbers), start=1):
        topic_title, blocks = clean_page_to_blocks(raw, ch_num, title)
        parsed_pages.append({
            "pdfPage": idx,
            "pageNumber": pnum,
            "topicTitle": topic_title,
            "blocks": blocks,
            "mcqs": [],
        })

    chapter_id = f"bio-{class_level}-ch{ch_num:02d}"
    norm = normalize_title(title)
    curated_pool = curated_by_title.get(norm, [])
    if not curated_pool:
        # Fuzzy title match for minor wording differences
        for k, v in curated_by_title.items():
            if norm in k or k in norm:
                curated_pool = v
                break

    match_curated_to_pages(chapter_id, title, parsed_pages, curated_pool)
    total_mcqs = sum(len(p["mcqs"]) for p in parsed_pages)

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
    curated_by_title = load_curated_by_chapter()
    chapters = []
    for ch_num, fname, title, unit in CLASS11_CHAPTERS:
        chapters.append(process_chapter(11, ch_num, CLASS11_DIR / fname, title, unit, curated_by_title))
    for ch_num, fname, title, unit in CLASS12_CHAPTERS:
        chapters.append(process_chapter(12, ch_num, CLASS12_DIR / fname, title, unit, curated_by_title))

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
    print(f"Done! {len(chapters)} chapters, {total_pages} pages, {total_mcqs} NEET MCQs -> {OUT_JSON} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    main()
