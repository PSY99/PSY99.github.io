# Homepage fonts

- **Headings & brand**: [Newsreader](https://github.com/productiontype/Newsreader) variable Latin WOFF2 (regular & italic, `opsz` 6–72, `wght` 200–800)
- **Body & UI**: [Inter](https://github.com/rsms/inter) variable Latin WOFF2 (regular & italic, `wght` 100–900)
- **Chinese fallback**: [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) v41 WOFF2 subsets at weights 400 and 600, scoped via CSS `unicode-range` to CJK codepoints so Latin glyphs always render in Newsreader or Inter.

All fonts are licensed under the SIL Open Font License 1.1 (`OFL-Inter.txt`, `OFL-Newsreader.txt`, and `OFL-NotoSansSC.txt`).

Official Noto Sans SC TTF sources (used by `scripts/build_fonts.py`):

- Regular: https://fonts.gstatic.com/s/notosanssc/v41/k3kCo84MPvpLmixcA63oeAL7Iqp5IZJF9bmaG9_FnYw.ttf
- Semibold: https://fonts.gstatic.com/s/notosanssc/v41/k3kCo84MPvpLmixcA63oeAL7Iqp5IZJF9bmaGwHCnYw.ttf

After adding new Chinese text, rebuild the CJK subsets with `fonttools` and `brotli` installed:

```bash
python scripts/build_fonts.py regular.ttf semibold.ttf
```
