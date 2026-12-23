# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers evaluating Angel De La Torre for a job, and potential clients evaluating him for freelance or contract work. Both arrive wanting to judge quickly whether he can deliver, then either view his projects and CV or get in touch.

## Product Purpose

Personal portfolio site for Angel De La Torre. It presents who he is, the projects he has built, his certificates and CV, and how to contact him, in Spanish and English. Success means a visitor leaves with a clear sense of what he builds and a path to contact him.

## Positioning

A full-stack developer who ships. The site's job is to prove delivery of real, finished products, not to showcase design for its own sake.

## Operating Context

Visitors reach the site from links shared in applications, outreach messages, and social profiles, typically on desktop and mobile. Recruiters often skim and open the CV or project list; clients often look for proof of past work before reaching out.

## Capabilities and Constraints

- Bilingual: Spanish and English, with content kept in parity.
- Two designs on one HTML structure: a terminal/pixel-art design on `/` and a formal design on `/formal`.
- Projects and certificates are versioned in the repository as content collections, not edited in a CMS.
- Static site (Astro, output static) deployed on Vercel. The only server-side behavior is the contact form, sent by email through Resend.
- Downloadable CVs are maintained in the repository.

## Brand Commitments

Name: Angel De La Torre. Both designs and both languages are existing commitments the site must keep.

## Evidence on Hand

- Projects: `src/content/projects/{es,en}/`, with preview images in `src/content/assets/projects/`.
- Certificates: `src/content/certificates/{es,en}/`.
- Experience and education: `src/content/experience/`, `src/content/education/`.
- Blog: `src/content/blog/`.
- Downloadable CVs: `public/`.

## Product Principles

- Proof over decoration: projects and shipped work carry the credibility, not visual flourish.
- Fast evaluation: a recruiter or client should find the CV, projects, and contact path without hunting.
- Bilingual parity: Spanish and English are equal first-class versions of the same content.
- Repository as source of truth: content lives in versioned files, and the site stays static.

## Accessibility & Inclusion

Not yet established. Record a standard here if one is chosen.
