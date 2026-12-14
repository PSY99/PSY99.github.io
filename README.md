# Zian Luo · 罗子安

This bilingual Jekyll site uses [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io/tree/2cc1577eeaf2f74dede6d016a70722dbd409ea2f) by Yi Ren. It adapts the masthead, author sidebar, responsive Sass layout and paper boxes to the existing publication collection. The site keeps its English and Chinese URLs, local fonts and metadata.

## Editing content

- Update `_data/profile.yml` and `_data/profile_zh.yml` together. The English file holds the shared portrait and contact links. News entries display in file order.
- Add one Markdown file per paper under `_publications/YYYY/`. Use the existing front matter for authors, publication date, venue, figure, abstract and resource links. Append `*` for equal contribution and `#` for a corresponding author. The homepage and full publication list share the same records.
- Edit the section links in `_data/navigation.yml`. The profile, navigation and publication templates live in `_includes/`.
- The Sass entry point is `assets/css/main.scss`. Site-specific adjustments live in `_sass/_site.scss` and `_sass/_publications.scss`. Follow [the font notes](assets/fonts/README.md) when adding Chinese characters.

## Local preview

```sh
bundle install
bundle exec jekyll serve
```

Open [the English homepage](http://127.0.0.1:4000/) or [the Chinese homepage](http://127.0.0.1:4000/zh/). The full publication lists are at `/publications.html` and `/zh/publications.html`.

## Credits

[AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) incorporates layout work from [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) and [Academic Pages](https://github.com/academicpages/academicpages.github.io). The bundled Breakpoint and Susy Sass sources come from AcadHomepage. Data and publication templates retain portions of [academic-homepage](https://github.com/luost26/academic-homepage). See [LICENSE](LICENSE) for the MIT notices. Font licenses are included in `assets/fonts/`.

