---
title: Your title
description: One or two sentences for the archive, RSS, and link previews.
date: 2027-01-01
tags: [any topic]
draft: true
---

Start with the question or example that made you write this note.

## Mathematics

Inline: $V(x)$. On its own line:

$$
V^\pi(x) = \mathbb{E}_\pi \left[ \sum_{t=0}^{\infty} \gamma^t\, r(x_t, u_t) \,\middle|\, x_0 = x \right]
$$

## Code

```python
def step(x, u):
    return 0.9 * x + 0.1 * u
```

## Figure

Put the image in `src/content/notes/images/`, then remove the backticks around this line:

`![What the figure shows, for readers who can't see it](./images/my-figure.svg "The caption printed below the figure.")`

## Links, footnotes, and references

Link to another note by its file name: `[another note](./another-note.md)`. Add a footnote like this.[^1] Cite a reference like this [\[1\]](#ref-1).

## References

1. <span id="ref-1"></span>Author, "Title," *Venue*, year.

[^1]: The text of the footnote.
