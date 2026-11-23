# Moments

The homepage features the two most recent Moments. The collection and activity navigation follow the same newest-first order.
The collection supports Sport and Academic life filters. Each entry has a detail page, tags, a table of contents, and a copy-link button.

## Add details

Edit the page bundle in content/moments/. Leave date absent until the real event date is known.
Undated entries remain visible in Moments, search, tags, and the archive without an invented date.

## Add photos

Keep supplied originals in pic/ as the source archive. Copy the selected photos into the corresponding page bundle, alongside index.md. Use descriptive filenames and fill the gallery list:

    gallery:
      - src: match.jpg
        alt: A clear description of the photograph
        caption: A short caption

The first photo becomes the card cover. Hugo produces WebP display images with a maximum size of 1200 pixels, while the viewer opens the full-size source. The gallery supports previous/next controls, arrow keys, Escape, and focus restoration.

## Preview

Run hugo server --renderToMemory --disableFastRender and open the printed localhost URL.
Build production output with hugo --minify before publishing. A preview does not require a GitHub push.
