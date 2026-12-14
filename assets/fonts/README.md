# Homepage fonts

The active theme uses Trebuchet MS or Helvetica for Latin text and local [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) v41 WOFF2 subsets for Chinese characters. The regular and semibold subsets contain just the characters used on this site.

The previous theme’s Inter and Newsreader files remain in the repository and are excluded from the site build.

All fonts are licensed under the SIL Open Font License 1.1 (`OFL-Inter.txt`, `OFL-Newsreader.txt`, and `OFL-NotoSansSC.txt`).

Official Noto Sans SC TTF sources (used by `scripts/build_fonts.py`):

- Regular: https://fonts.gstatic.com/s/notosanssc/v41/k3kCo84MPvpLmixcA63oeAL7Iqp5IZJF9bmaG9_FnYw.ttf
- Semibold: https://fonts.gstatic.com/s/notosanssc/v41/k3kCo84MPvpLmixcA63oeAL7Iqp5IZJF9bmaGwHCnYw.ttf

After adding new Chinese text, rebuild the CJK subsets with `fonttools` and `brotli` installed:

```bash
python scripts/build_fonts.py regular.ttf semibold.ttf
```
