---
name: doc-extract
description: 'The user has documents (pptx, pdf, docx) to get information out of into markdown: extracting a whole document, finding where something is said, or keeping notes while reading through one.'
---

# Getting information out of documents

## Doctrine

- The important information, not the drawing: what a schema says is written in plain lines, its layout is not reproduced.
- Fast over exhaustive: one pass, no second validation.
- Every line kept names its document and its page.

## Two flows

```
 the user knows what they want, or wants it all    ──▶ flows/extract-all.md      the whole document to markdown, then "where is X?"
 the user is reading and finds as they go          ──▶ flows/reading-notes.md    "save that": a notes file grows as they read
```

The user's first message usually tells which; when it does not, one question. Read the flow's file, in this skill's directory, then follow it. A session can go from one to the other.

## Reading a page image is a sub-agent's job

An image is never read in the main session: a sub-agent reads it, three pages at most per sub-agent. On this system image reading fails at random, "the model does not support images" among the errors: a failed sub-agent is replaced by a new one with the same brief, as many times as it takes. The error says nothing about the page.

The brief holds: the paths of the page PNGs, the path of the document's `index.md` with the page numbers so the sub-agent reads the text those pages already have, what to take from the visuals, and where to write it. What to take, unless the flow says otherwise: what the visual shows and the text lacks, in plain bullets, names and figures as written, who or what relates to what in a few words.

## Scripts

`<skill-base>` is this skill's directory, `<work>` the folder the user works in.

```bash
<skill-base>/scripts/extract.py --out <work>/extracted <files or folders>   # text of each document ──▶ extracted/<document>/index.md
<skill-base>/scripts/page.py <work>/extracted/<document> 4 5 6              # pages ──▶ PNGs, their paths printed
<skill-base>/scripts/page.py <work>/extracted/<document> --marked           # every page marked [look:
<skill-base>/scripts/page.py <work>/extracted/<document> 4 --box 0 0 50 50  # zoom, in percent: left top right bottom
<skill-base>/scripts/assemble.py <work>/extracted/<document>                # text + visual notes ──▶ document.md, lists the pages left to read
```

`index.md` holds the document's text under one heading per page, `## Page N` or `## Slide N`. A line starting with `[look:` marks a page whose content is probably in a visual: a slide holding pictures, a diagram or drawn shapes, a pdf page with almost no text. The mark is generous: a slide with a decorative picture carries it too.

## Setup

- `extract.py` runs through `uv`, which installs `python-pptx` for it. Without `uv`: `pip install python-pptx`, then `python3 extract.py`.
- poppler (`pdftotext`, `pdftoppm`, `pdfinfo`): the text of a pdf, the rendering of every page.
- LibreOffice (`soffice`): the rendering of a pptx slide.
- pandoc: a docx.

A missing tool is reported to the user with the install line for their system.
