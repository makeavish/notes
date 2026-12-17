---
title: Recommendations
cssclasses: [recommendations]
---

[Books](/recommendations/books/), [blogs](/recommendations/blogs/), [podcasts](/recommendations/podcasts/), and [talks](/recommendations/talks/) I recommend, with notes on why I picked them.

```base
filters:
  and:
    - file.inFolder(this.file.folder)
    - file.hasTag("recommendation")
    - draft != true
    - unlisted != true
formulas:
  pick: link(file.path, title)
  format: |
    if(file.hasTag("podcast-episode"), "Episode",
    if(file.hasTag("podcast"), "Podcast",
    if(file.hasTag("blog"), "Article",
    if(file.hasTag("book"), "Book",
    if(file.hasTag("talk"), "Talk", "Other")))))
  details: if(date, formula.format + " · " + date.format("MMM D, YYYY"), formula.format)
views:
  - type: list
    name: All
    markers: none
    separator: ""
    order: [formula.pick, formula.details]
    sort: [{ property: date, direction: DESC }]
  - type: list
    name: Product
    filters: file.hasTag("product")
    markers: none
    separator: ""
    order: [formula.pick, formula.details]
    sort: [{ property: date, direction: DESC }]
  - type: list
    name: Leadership
    filters: file.hasTag("leadership")
    markers: none
    separator: ""
    order: [formula.pick, formula.details]
    sort: [{ property: date, direction: DESC }]
  - type: list
    name: Life
    filters: file.hasTag("life")
    markers: none
    separator: ""
    order: [formula.pick, formula.details]
    sort: [{ property: date, direction: DESC }]
```
