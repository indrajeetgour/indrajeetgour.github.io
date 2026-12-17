---
title: "GitHub Pages for Beginners"
description: "Publish a fast, secure personal site or blog for free with GitHub Pages and Jekyll: no servers, no database."
categories: [jekyll, how-to]
---

GitHub Pages is a free way to publish a website straight from a GitHub repository. Because the output is plain static files (no server-side code and no database), it is **secure by default**, **very fast**, and needs zero maintenance. That makes it a great home for a portfolio, a blog, or project documentation.

## How it works

1. You push Markdown/HTML to a repository named `<username>.github.io`.
2. GitHub builds it with [Jekyll](https://jekyllrb.com/) and serves the result at `https://<username>.github.io`.
3. Every new push to the default branch rebuilds and republishes the site automatically.

## Step by step

1. **Create the repository.** On GitHub, create a public repository named exactly `<username>.github.io`.
2. **Add a page.** Commit an `index.md`:

   ```markdown
   ---
   title: Hello
   ---
   # Hello, world 👋
   ```

3. **Enable Pages.** Go to *Settings → Pages* and choose *Deploy from a branch*, then pick your default branch and the `/ (root)` folder.
4. **Write posts.** Add files to `_posts/` named `YYYY-MM-DD-title.md`. Jekyll turns each into a blog post.
5. **Preview locally (optional):**

   ```bash
   gem install bundler
   bundle install
   bundle exec jekyll serve --livereload
   # open http://localhost:4000
   ```

## Tips

- Start from a theme, or build your own layout once you are comfortable. This site is hand-built on Jekyll.
- Put repeated content (profile, links, skills) in `_data/*.yml` so you update it in one place.
- Use the `jekyll-seo-tag`, `jekyll-sitemap` and `jekyll-feed` plugins (all supported by GitHub Pages) for search engines and RSS.
- Want a custom domain? Add a `CNAME` file and point your DNS at GitHub.

That's it: a free, secure, globally cached website in a few minutes.
