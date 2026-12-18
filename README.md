# OTTER Website

Source for the OTTER (Open Toolkit for Training in Education Research) website — a graduate-student methods learning collective at The Ohio State University.

Static HTML / CSS / vanilla JS. No build step. Designed so any team member — developer or not — can edit content through GitHub's web editor.

## File structure

```
.
├── index.html                  All page content
├── assets/
│   ├── css/style.css           All styling
│   ├── js/script.js            Interactivity (smooth scroll, tabs, .ics download)
│   ├── images/
│   │   ├── otter-logo.png      Header logo (replace with the otter PNG)
│   │   ├── favicon-16.png      16x16 favicon
│   │   ├── favicon-32.png      32x32 favicon
│   │   └── apple-touch-icon.png  180x180
│   └── docs/                   PPT files, named like 2026-09-method.pdf
├── make_favicons.py            One-off helper: generate favicon sizes from logo
└── README.md
```

## Common edits

All content is in `index.html`. No build step.

- **Next public talk**: edit the block that starts with `<aside class="next"`. Change the topic line and the When / Where / Led by rows.
- **Add a talk**: under `Methods we have covered`, find the method's `<article class="method">` card and add one `<li>` to its `<ul class="talks">` (date and speaker, title, slides link). Save the slides as PDF in `assets/docs/`, named like `2027-02-method-name.pdf`.
- **Add a method**: copy a whole `<article class="method">` card and change the name, the description and the talks. Two cards fit in a row; with more, the row scrolls sideways and Previous / Next buttons appear on their own.
- **Add a person**: copy one `<article>` inside `<div class="band-body people">`. Put a 4:5 portrait in `assets/images/people/`.
- **Contact address**: in the `<footer id="contact">` block.

Colors and type are set at the top of `assets/css/style.css`.
