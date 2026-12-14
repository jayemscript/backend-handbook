# backend-handbook

A static, Markdown-powered reference for backend engineering. Next.js renders the pages at build time. The exported site can be hosted on any static file server.

## Development

Requires Node.js and pnpm. Install dependencies and start the development server:

```sh
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Run `pnpm lint` to check the source and `pnpm build` to create the static site in `out/`.

## Content

Each Markdown file in `content/` describes one topic. Numeric filename prefixes control topic order and are omitted from the URL. For example, `01-api-design.md` becomes `/topics/api-design/`. Term URLs use a slug derived from each `##` heading.

Start a topic file with its title and a short summary:

```markdown
# API Design

Learn how to design clear APIs for clients and services.

## Pagination
```

Add terms using `##` headings. The first paragraph after a term heading is its short description. For expanded entries, add `### Description`, `### Why it matters`, `### Usage`, and `### Common mistakes` sections. Add an optional `### Example` section with fenced code, and `### Related terms` with links to other term pages. Use existing topic and term slugs in related links, such as `/topics/api-design/rest-api/`.

The app reads Markdown while building the site. New topic files and term headings are discovered automatically. Keep filenames and term headings unique after slug generation.

## Static hosting

Run `pnpm build`, then publish the generated `out/` directory. Configure the host to serve directory-style routes and use `404.html` for missing pages. The site has no runtime database or API server.
