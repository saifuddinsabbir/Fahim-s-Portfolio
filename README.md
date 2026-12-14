# tanvir-ahmed-fahim.github.io

Personal academic website of Tanvir Ahmed Fahim, published with GitHub Pages at
<https://tanvir-ahmed-fahim.github.io/>.

It is a single static page with no build step: plain HTML, CSS and a small amount of JavaScript.

## Structure

```
index.html            main page
thanks.html           shown after the contact form is sent
404.html              page-not-found
favicon.svg
assets/
  css/style.css
  js/main.js          mobile menu, publication filter, image viewer
  docs/               CV and professional résumé (PDF)
  img/
    profile/          portrait
    projects/         project figures (name.jpg full size, name-sm.jpg thumbnail)
    experience/       Nagorik TV and Bangladesh Army photos
    awards/           Best Poster Award photos
```

## Common updates

**Add a publication.** In `index.html`, copy one `<li class="pub">` block and set its
`data-status` to `published`, `accepted` or `review`, then update the counts on the four filter
buttons. Numbering is automatic.

**Move a paper from accepted to published.** Change its `data-status` and the label inside its
`status` badge, move the block up with the other published papers, and update the counts.

The page is generated from plain HTML; edit `index.html` directly.

**Replace the CV.** Overwrite `assets/docs/Tanvir-Ahmed-Fahim-CV.pdf` with the new file, keeping the same name.

**Add images.** Keep the long edge at about 1600 px for the full image and 720 px for the
`-sm` thumbnail, saved as JPEG.

## Contact form

The form uses [FormSubmit](https://formsubmit.co). The first message sent to a new address
triggers a confirmation email to tanvirahmedfahim.baiust@gmail.com, which must be accepted once.
