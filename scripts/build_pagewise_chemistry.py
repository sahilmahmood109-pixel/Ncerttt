#!/usr/bin/env python3
"""
Extract page-by-page digital text for all 19 rationalized NCERT Chemistry chapters
(Class 11 & Class 12) downloaded from ncert.nic.in into public/data/pagewise-chem.json
and src/data/pagewiseChemChaptersMeta.ts.
"""

import json
import re
import subprocess
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
PDF_DIR = Path("/tmp/ncert-chem-pdfs")
OUT_JSON = ROOT / "public" / "data" / "pagewise-chem.json"
OUT_META_TS = ROOT / "src" / "data" / "pagewiseChemChaptersMeta.ts"

CLASS11_CHAPTERS = [
    (1, "kech101.pdf", "Some Basic Concepts of Chemistry", "Unit 1 · Basic Concepts"),
    (2, "kech102.pdf", "Structure of Atom", "Unit 2 · Atomic Structure"),
    (3, "kech103.pdf", "Classification of Elements and Periodicity in Properties", "Unit 3 · Periodicity"),
    (4, "kech104.pdf", "Chemical Bonding and Molecular Structure", "Unit 4 · Chemical Bonding"),
    (5, "kech106.pdf", "Thermodynamics", "Unit 5 · Thermodynamics"),
    (6, "kech107.pdf", "Equilibrium", "Unit 6 · Equilibrium"),
    (7, "kech201.pdf", "Redox Reactions", "Unit 7 · Redox Reactions"),
    (8, "kech204.pdf", "The p-Block Elements (Group 13 & 14)", "Unit 8 · p-Block (13 & 14)"),
    (9, "kech205.pdf", "Organic Chemistry – Some Basic Principles and Techniques", "Unit 9 · General Organic Chemistry"),
    (10, "kech206.pdf", "Hydrocarbons", "Unit 10 · Hydrocarbons"),
]

CLASS12_CHAPTERS = [
    (1, "lech102.pdf", "Solutions", "Unit 1 · Solutions"),
    (2, "lech103.pdf", "Electrochemistry", "Unit 2 · Electrochemistry"),
    (3, "lech104.pdf", "Chemical Kinetics", "Unit 3 · Chemical Kinetics"),
    (4, "lech107.pdf", "The p-Block Elements (Group 15 to 18)", "Unit 4 · p-Block (15 to 18)"),
    (5, "lech108.pdf", "The d- and f-Block Elements", "Unit 5 · d- and f-Block"),
    (6, "lech109.pdf", "Coordination Compounds", "Unit 6 · Coordination Compounds"),
    (7, "lech201.pdf", "Haloalkanes and Haloarenes", "Unit 7 · Haloalkanes & Haloarenes"),
    (8, "lech202.pdf", "Alcohols, Phenols and Ethers", "Unit 8 · Alcohols, Phenols & Ethers"),
    (9, "lech203.pdf", "Aldehydes, Ketones and Carboxylic Acids", "Unit 9 · Aldehydes, Ketones & Acids"),
    (10, "lech204.pdf", "Amines", "Unit 10 · Amines"),
    (11, "lech205.pdf", "Biomolecules", "Unit 11 · Biomolecules"),
]

NOISE_LINE_RE = re.compile(
    r"^(?:Reprint\s+\d{4}-\d{2}|CHEMISTRY|Rationalised\s+\d{4}-\d{2}|\d{1,3}|"
    r"UNIT\s+\d+|Unit\s+\d+|Not to be republished|©\s*NCERT)$",
    re.IGNORECASE,
)
SECTION_HEADING_RE = re.compile(r"^\d+\.\d+(?:\.\d+)?\s+[A-Z].{2,85}$")
FIG_RE = re.compile(r"^(?:Fig(?:ure)?\.?\s*\d+\.\d+[a-z]?)\b", re.IGNORECASE)
TABLE_RE = re.compile(r"^(?:Table\s*\d+\.\d+[a-z]?)\b", re.IGNORECASE)
EXERCISE_START_RE = re.compile(r"^(?:EXERCISES|INTEXT QUESTIONS|ANSWERS)\s*$", re.IGNORECASE)
SUMMARY_HEADING_RE = re.compile(r"^SUMMARY\s*$", re.IGNORECASE)


def extract_pdf_pages(pdf_path: Path) -> list[str]:
    res = subprocess.run(
        ["pdftotext", str(pdf_path), "-"],
        capture_output=True,
        text=True,
        errors="replace",
        check=True,
    )
    pages = res.stdout.split("\x0c")
    return [p for p in pages if p.strip()]


def detect_printed_page_number(raw_page: str, fallback: int) -> int:
    lines = [ln.strip() for ln in raw_page.splitlines() if ln.strip()]
    for ln in lines[:4] + lines[-4:]:
        if re.fullmatch(r"\d{1,3}", ln):
            val = int(ln)
            if 1 <= val <= 450:
                return val
    return fallback


def parse_blocks(raw_page: str, ch_title: str) -> tuple[list[dict[str, Any]], str, bool]:
    """Returns (blocks, topic_title, is_exercise_page)."""
    raw_lines = [ln.strip() for ln in raw_page.splitlines()]
    blocks: list[dict[str, Any]] = []
    para_buf: list[str] = []
    topic_title = ch_title
    in_summary = False
    seen_figs: set[str] = set()
    seen_tables: set[str] = set()

    def flush_para():
        nonlocal para_buf
        if not para_buf:
            return
        text = " ".join(para_buf)
        text = re.sub(r"\s{2,}", " ", text).strip()
        text = re.sub(r"-\s+([a-z])", r"\1", text)
        para_buf = []
        if len(text) < 25:
            return
        # Skip raw repeated table numbers / junk lines
        if sum(c.isalpha() for c in text) < max(8, int(len(text) * 0.35)):
            return
        # Cap super-long blocks cleanly for mobile readability
        blocks.append({
            "type": "summary" if in_summary else "paragraph",
            "text": text[:1600],
        })

    for line in raw_lines:
        if not line:
            flush_para()
            continue
        if NOISE_LINE_RE.match(line):
            continue
        if EXERCISE_START_RE.match(line):
            flush_para()
            if line.upper() == "EXERCISES":
                return blocks, topic_title, True
            continue
        if SUMMARY_HEADING_RE.match(line):
            flush_para()
            in_summary = True
            blocks.append({"type": "section-heading", "text": "Summary"})
            topic_title = "Summary"
            continue

        # Compact Figure badge
        fm = FIG_RE.match(line)
        if fm:
            flush_para()
            badge = re.sub(r"\s+", " ", fm.group(0)).replace("Figure", "Fig.")
            if badge not in seen_figs:
                seen_figs.add(badge)
                blocks.append({"type": "figure-badge", "text": badge})
            continue

        # Compact Table badge
        tm = TABLE_RE.match(line)
        if tm:
            flush_para()
            badge = re.sub(r"\s+", " ", tm.group(0))
            if badge not in seen_tables:
                seen_tables.add(badge)
                blocks.append({"type": "table-badge", "text": badge})
            continue

        # Skip pure running header repeating chapter title
        if line.lower() == ch_title.lower() and blocks:
            continue

        if SECTION_HEADING_RE.match(line):
            flush_para()
            clean_h = re.sub(r"\s{2,}", " ", line).strip()
            blocks.append({"type": "section-heading", "text": clean_h})
            if topic_title == ch_title:
                topic_title = clean_h
            continue

        # Skip stray lone symbols/page bullets
        if len(line) <= 2 and not line.isalpha():
            continue

        para_buf.append(line)

    flush_para()
    return blocks, topic_title, False


def build_chapter(class_level: int, ch_num: int, filename: str, title: str, unit: str) -> dict[str, Any] | None:
    pdf_path = PDF_DIR / filename
    if not pdf_path.exists() or pdf_path.stat().st_size < 10_000:
        print(f"MISSING PDF: {pdf_path}")
        return None

    ch_id = f"pw-chem-{class_level}-{ch_num}"
    raw_pages = extract_pdf_pages(pdf_path)
    pages_out: list[dict[str, Any]] = []
    running_page = 1

    for idx, raw_p in enumerate(raw_pages):
        blocks, topic_title, is_ex = parse_blocks(raw_p, title)
        if is_ex and len(blocks) < 2:
            break
        text_blocks = [b for b in blocks if b["type"] in ("paragraph", "summary")]
        if not text_blocks and len(blocks) < 2:
            if is_ex:
                break
            continue
        printed = len(pages_out) + 1

        pages_out.append({
            "pdfPage": idx + 1,
            "pageNumber": printed,
            "topicTitle": topic_title[:80],
            "blocks": blocks,
            "mcqs": [],
        })
        if is_ex:
            break

    if not pages_out:
        print(f"EMPTY CHAPTER: {ch_id} ({filename})")
        return None

    return {
        "id": ch_id,
        "classLevel": class_level,
        "chapterNumber": ch_num,
        "title": title,
        "unit": unit,
        "pageCount": len(pages_out),
        "totalMcqs": 0,
        "startPage": pages_out[0]["pageNumber"],
        "endPage": pages_out[-1]["pageNumber"],
        "pages": pages_out,
    }


def main():
    chapters: list[dict[str, Any]] = []
    for num, fn, title, unit in CLASS11_CHAPTERS:
        ch = build_chapter(11, num, fn, title, unit)
        if ch:
            chapters.append(ch)
            print(f"11-{num:02d} {title}: {ch['pageCount']} pages (p.{ch['startPage']}-{ch['endPage']})")

    for num, fn, title, unit in CLASS12_CHAPTERS:
        ch = build_chapter(12, num, fn, title, unit)
        if ch:
            chapters.append(ch)
            print(f"12-{num:02d} {title}: {ch['pageCount']} pages (p.{ch['startPage']}-{ch['endPage']})")

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(chapters, ensure_ascii=False), encoding="utf-8")

    meta_list = [
        {
            "id": c["id"],
            "classLevel": c["classLevel"],
            "chapterNumber": c["chapterNumber"],
            "title": c["title"],
            "unit": c["unit"],
            "pageCount": c["pageCount"],
            "totalMcqs": c["totalMcqs"],
            "startPage": c["startPage"],
            "endPage": c["endPage"],
        }
        for c in chapters
    ]
    ts = (
        "import type { PageWiseChapterMeta } from '../types/pagewise';\n\n"
        "export const PAGEWISE_CHEM_CHAPTERS_META: PageWiseChapterMeta[] = "
        + json.dumps(meta_list, indent=2, ensure_ascii=False)
        + ";\n"
    )
    OUT_META_TS.write_text(ts, encoding="utf-8")

    total_pages = sum(c["pageCount"] for c in chapters)
    print(f"\nDONE: {len(chapters)} chapters, {total_pages} pages -> {OUT_JSON} ({OUT_JSON.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
