#!/usr/bin/env python3
"""
Extract page-by-page Unicode Devanagari Hindi NCERT Biology text from all 32
official Hindi NCERT PDFs (/tmp/ncert-hindi-pdfs/khbo101..119.pdf, lhbo101..113.pdf)
using IIT-Delhi's Walkman-Chanakya905 -> Unicode converter tables, and write
`page:${ch.id}::p${p.pageNumber}` entries to public/data/hi/pagewise-bio.json.
"""

import json
import re
import subprocess
import unicodedata
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EN_JSON = ROOT / "public" / "data" / "pagewise-bio.json"
HI_JSON = ROOT / "public" / "data" / "hi" / "pagewise-bio.json"
PDF_DIR = Path("/tmp/ncert-hindi-pdfs")
CONV_DIR = Path("/tmp/fontconv/FontConverters")


def compile_walkman_rules(path: Path) -> list[tuple[re.Pattern, str]]:
    compiled = []
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        if not raw_line.strip():
            continue
        parts = raw_line.split("\t")
        find_pat = parts[0]
        repl = parts[1] if len(parts) >= 2 else ""
        if find_pat == r"\s+" and repl == "$0":
            continue
        m = re.fullmatch(r"(?:\\x\{([0-9a-fA-F]+)\}|\\x([0-9a-fA-F]{2}))(\+?)", find_pat)
        if not m:
            raise ValueError(f"Unexpected walkman pattern: {find_pat!r}")
        ch = chr(int(m.group(1) or m.group(2), 16))
        plus = m.group(3)
        pat = re.compile(re.escape(ch) + plus)
        repl_py = re.sub(r"\\+x\{([0-9a-fA-F]+)\}", lambda m2: chr(int(m2.group(1), 16)), repl)
        compiled.append((pat, repl_py))
    return compiled


def compile_reorder_rules(path: Path) -> list[tuple[re.Pattern, str]]:
    compiled = []
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        if not raw_line.strip():
            continue
        parts = raw_line.split("\t")
        find_pat = parts[0]
        repl = parts[1] if len(parts) >= 2 else ""
        pat = re.compile(find_pat)
        repl_py = re.sub(r"\\+x\{([0-9a-fA-F]+)\}", lambda m2: chr(int(m2.group(1), 16)), repl)
        repl_py = re.sub(r"\$(\d+)", r"\\g<\1>", repl_py)
        compiled.append((pat, repl_py))
    return compiled


WALKMAN_RULES = compile_walkman_rules(CONV_DIR / "walkman.tsv")
REORDER_RULES = compile_reorder_rules(CONV_DIR / "reorder.tsv")

# Post-reorder Devanagari & punctuation fixups for edge cases in NCERT PDFs
POST_FIXUPS: list[tuple[re.Pattern, str]] = [
    # Numeric dots mistakenly mapped to 'ण्' (e.g. 1ण्1 -> 1.1, 1ण्2ण्3 -> 1.2.3)
    (re.compile(r"(?<=\d)ण्(?=\d)"), "."),
    # Vowel combinations that escaped reorder.tsv
    (re.compile(r"अा"), "आ"),
    (re.compile(r"अॉ"), "ऑ"),
    (re.compile(r"एे"), "ऐ"),
    (re.compile(r"एै"), "ऐ"),
    # 'प' + matras (including 'ॅ') + 'η' -> 'फ'
    (re.compile(r"प([Ρρ्ाुूेैोौॊॉॅींँ]*)η"), r"फ\1"),
    # 'व' + matras + 'η' -> 'क'
    (re.compile(r"व([Ρρ़्ाुूेैोौॊॉॅीृंँ]*)η"), r"क\1"),
    # 'ε' followed by 'ं'/'ँ' + consonant -> consonant + 'ि' + 'ं'/'ँ'
    (re.compile(r"ε([ंँ])((?:[क-ह]़?्)*[क-ह]़?)"), r"\2ि\1"),
    # 'ε' before matra 'े'/'ै' (e.g. कार्बाεेनक -> कार्बोनिक)
    (re.compile(r"ाεे([क-ह]़?)"), r"ो\1ि"),
    (re.compile(r"ाεें([क-ह]़?)"), r"ों\1ि"),
    # 'श्ρव' -> 'र्श्व' (repha after half consonant)
    (re.compile(r"((?:[क-ह]़?्)+)ρ([क-ह]़?[ाुूेैोौॊॉीृ]?)"), r"र्\1\2"),
    # 'Ρ' (rakar) after halant or candra-e (e.g. द्Ρ -> द्र, टॅΡा -> ट्रॉ)
    (re.compile(r"([क-ह]़?)([्ाुूेैोौॊॉॅीृंँ]*)Ρ"), r"\1्र\2"),
    (re.compile(r"Ρ"), "्र"),
    # Stray 'ε' before consonant cluster if any remained
    (re.compile(r"ε((?:[क-ह]़?्)*[क-ह]़?)"), r"\1ि"),
    # Stray 'ρ' after vowel+anusvara
    (re.compile(r"([क-ह]़?[ाुूेैोौॊॉीृ][ंँ])ρ"), r"र्\1"),
    # Stray 'ρ' after consonant
    (re.compile(r"([क-ह]़?[ाुूेैोौॊॉीृ]?)ρ"), r"र्\1"),
    # Clean any leftover Greek/control artifacts if isolated
    (re.compile(r"[ρηεμ]+"), ""),
]


def convert_chanakya(text: str) -> str:
    for pat, repl in WALKMAN_RULES:
        text = pat.sub(repl, text)
    for pat, repl in REORDER_RULES:
        text = pat.sub(repl, text)
    for pat, repl in POST_FIXUPS:
        text = pat.sub(repl, text)
    return unicodedata.normalize("NFC", text)


def is_chanakya_font(family: str) -> bool:
    return ("Walkman" in family) or ("Chanakya" in family)


NOISE_RE = re.compile(
    r"^(?:Reprint\s+\d{4}-\d{2}|Rationalised\s+\d{4}-\d{2}|BIOLOGY|जीव\s*विज्ञान|\d{1,3})$",
    re.IGNORECASE,
)
FIG_RE = re.compile(r"^(?:चित्र|Figure|Fig\.?)\s+(\d+\.\d+[a-z]?)\b(.*)$", re.IGNORECASE)
TABLE_RE = re.compile(r"^(?:सारणी|तालिका|Table)\s+(\d+\.\d+[a-z]?)\b(.*)$", re.IGNORECASE)
SEC_HEAD_RE = re.compile(r"^\d+\.\d+(?:\.\d+)?\s+\S.{1,90}$")
CH_HEAD_RE = re.compile(r"^(?:अध्याय\s+\d+|इकाई\s+\S+|CHAPTER\s+\d+|UNIT\s+\S+.*)$", re.IGNORECASE)
SUMMARY_HEAD_RE = re.compile(r"^(?:सारांश|अभ्यास|Summary|Exercises)$", re.IGNORECASE)


def extract_hindi_pdf_pages(pdf_path: Path) -> list[dict]:
    res = subprocess.run(
        ["pdftohtml", "-xml", "-i", "-stdout", str(pdf_path)],
        check=True,
        capture_output=True,
    )
    root = ET.fromstring(res.stdout.decode("utf-8", errors="replace"))
    font_specs: dict[str, tuple[str, int]] = {}
    pages_out: list[dict] = []

    for page in root.findall("page"):
        for fs in page.findall("fontspec"):
            font_specs[fs.attrib["id"]] = (
                fs.attrib.get("family", ""),
                int(fs.attrib.get("size", "16")),
            )

        # Group <text> spans into visual lines by 'top' coordinate (within 5px)
        # while splitting separate columns/sidebars when horizontal gap > 45px
        spans = []
        for el in page.findall("text"):
            raw = "".join(el.itertext())
            if not raw.strip():
                continue
            fid = el.attrib.get("font", "")
            fam, fsize = font_specs.get(fid, ("", 16))
            top = int(el.attrib.get("top", "0"))
            left = int(el.attrib.get("left", "0"))
            width = int(el.attrib.get("width", "0"))
            spans.append((top, left, width, fam, fsize, raw))

        spans.sort(key=lambda x: (x[0], x[1]))

        # Cluster into lines
        lines: list[list[tuple[int, int, int, str, int, str]]] = []
        for sp in spans:
            if not lines or abs(sp[0] - lines[-1][0][0]) > 5:
                lines.append([sp])
            else:
                prev = lines[-1][-1]
                gap = sp[1] - (prev[1] + prev[2])
                if gap > 20:
                    lines.append([sp])
                else:
                    lines[-1].append(sp)

        # Convert each line: merge contiguous Chanakya spans before converting
        converted_lines: list[tuple[int, int, int, str]] = []  # (top, left, max_fsize, text)
        for line_spans in lines:
            line_spans.sort(key=lambda x: x[1])
            buf = ""
            buf_is_hi: bool | None = None
            out_parts: list[str] = []
            max_fsize = max(s[4] for s in line_spans)
            top = line_spans[0][0]
            left = line_spans[0][1]

            for _, _, _, fam, _, raw in line_spans:
                hi = is_chanakya_font(fam)
                if buf_is_hi is None:
                    buf = raw
                    buf_is_hi = hi
                elif buf_is_hi == hi:
                    buf += raw
                else:
                    out_parts.append(convert_chanakya(buf) if buf_is_hi else buf)
                    buf = raw
                    buf_is_hi = hi
            if buf:
                out_parts.append(convert_chanakya(buf) if buf_is_hi else buf)

            line_text = re.sub(r"\s+", " ", "".join(out_parts)).strip()
            if not line_text or NOISE_RE.match(line_text):
                continue
            converted_lines.append((top, left, max_fsize, line_text))

        # Build blocks from converted lines
        blocks: list[dict[str, str]] = []
        para_buf: list[str] = []
        topic_title = ""

        def flush_para():
            nonlocal para_buf
            if not para_buf:
                return
            joined = ""
            for frag in para_buf:
                if not joined:
                    joined = frag
                elif joined.endswith("-") and not joined.endswith(" -"):
                    joined = joined[:-1] + frag
                else:
                    joined += " " + frag
            joined = re.sub(r"\s+", " ", joined).strip()
            if joined:
                blocks.append({"type": "paragraph", "text": joined})
            para_buf = []

        for top, left, fsize, text in converted_lines:
            # Skip top running header if it's tiny/header at very top
            if top < 75 and len(text) < 60 and not SEC_HEAD_RE.match(text) and not CH_HEAD_RE.match(text):
                continue

            if FIG_RE.match(text):
                flush_para()
                blocks.append({"type": "figure-badge", "text": text})
                continue
            if TABLE_RE.match(text):
                flush_para()
                blocks.append({"type": "table-badge", "text": text})
                continue
            if CH_HEAD_RE.match(text) or fsize >= 30:
                flush_para()
                blocks.append({"type": "chapter-heading", "text": text})
                if not topic_title:
                    topic_title = text
                continue
            if SEC_HEAD_RE.match(text) or SUMMARY_HEAD_RE.match(text):
                flush_para()
                btype = "summary" if SUMMARY_HEAD_RE.match(text) else "section-heading"
                blocks.append({"type": btype, "text": text})
                if not topic_title:
                    topic_title = text
                continue

            para_buf.append(text)
            # Flush paragraph on sentence end if buffer is reasonably long
            if len(" ".join(para_buf)) > 260 and text.endswith(("।", ".", "?", "!")):
                flush_para()

        flush_para()
        pages_out.append({
            "pdfPage": int(page.attrib["number"]),
            "topicTitle": topic_title,
            "blocks": blocks,
        })

    return pages_out


def main():
    en_chapters = json.loads(EN_JSON.read_text(encoding="utf-8"))
    hi_data: dict = {}
    if HI_JSON.exists():
        try:
            hi_data = json.loads(HI_JSON.read_text(encoding="utf-8"))
        except Exception:
            hi_data = {}

    total_pages_written = 0
    for ch in en_chapters:
        cid = ch["id"]
        cnum = ch["chapterNumber"]
        prefix = "khbo1" if ch["classLevel"] == 11 else "lhbo1"
        pdf_path = PDF_DIR / f"{prefix}{cnum:02d}.pdf"
        hi_pages = extract_hindi_pdf_pages(pdf_path)
        en_pages = ch["pages"]

        # Map hi_pages to en_pages proportionally so no Hindi content is lost
        n_en = len(en_pages)
        n_hi = len(hi_pages)
        buckets: list[list[dict]] = [[] for _ in range(n_en)]
        if n_en == n_hi:
            for i in range(n_en):
                buckets[i].append(hi_pages[i])
        else:
            for j in range(n_hi):
                target_idx = min(n_en - 1, (j * n_en) // n_hi)
                buckets[target_idx].append(hi_pages[j])
            if n_hi < n_en and not buckets[-1] and buckets[-2]:
                last_hp = buckets[-2][-1]
                b_list = last_hp["blocks"]
                if len(b_list) > 2:
                    mid = len(b_list) // 2
                    buckets[-1].append({
                        "pdfPage": last_hp["pdfPage"],
                        "topicTitle": last_hp["topicTitle"],
                        "blocks": b_list[mid:],
                    })
                    last_hp["blocks"] = b_list[:mid]

        for i, en_p in enumerate(en_pages):
            pid = f"{cid}::p{en_p['pageNumber']}"
            merged_blocks: list[dict[str, str]] = []
            topic = ""
            for hp in buckets[i]:
                if not topic and hp["topicTitle"]:
                    topic = hp["topicTitle"]
                merged_blocks.extend(hp["blocks"])

            entry: dict = {"blocks": merged_blocks}
            if topic:
                entry["topicTitle"] = topic
            hi_data[f"page:{pid}"] = entry
            total_pages_written += 1

        print(f"Extracted {cid}: en_pages={n_en}, hi_pages={n_hi}")

    HI_JSON.parent.mkdir(parents=True, exist_ok=True)
    HI_JSON.write_text(json.dumps(hi_data, ensure_ascii=False), encoding="utf-8")
    print(f"Done! Wrote {total_pages_written} Hindi pages to {HI_JSON}")


if __name__ == "__main__":
    main()
