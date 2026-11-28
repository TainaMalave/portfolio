---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
draft: true
# One of the blog filters, e.g. Implementation, Side projects, Homelab.
category: Side projects
# Extra labels shown on the post (not used as filters).
tags: []
description: ""        # one-sentence summary for search engines and link previews
# Optional cover image saved in this post's folder (16:9 works best):
# cover: cover.png
# coverAlt: "What the image shows"
# coverCaption: "Optional caption"
---

Write your intro here.

## First section

Code blocks get a filename bar and a Copy button:

```js {filename="example.js"}
console.log("hello");
```
