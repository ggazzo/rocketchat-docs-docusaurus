---
title: "Typography"
slug: /docs/typography
sidebar_position: 4
custom_edit_url: null
---

# Typography
Rocket.Chat uses **Inter**, a modern, open-source sans-serif typeface designed for screens. Inter is the only typeface across all Rocket.Chat materials, including web, product, print and marketing.

Inter is available for free on [Google Fonts](https://fonts.google.com/specimen/Inter).

## Weights {#weights}

|              |       |
|--------------|-------|
| Weight       | Value |
| **Regular**  | 400   |
| **Medium**   | 500   |
| **Semibold** | 600   |
| **Bold**     | 700   |

:::warning

Never use Inter Light (300) or Thin (100). These weights are not part of the Rocket.Chat type system.

:::

### Font stack (CSS) {#font-stack-css}

```
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
  Oxygen, Ubuntu, Cantarell, sans-serif;
```

------------------------------------------------------------------------

## Headings {#headings}

All headings use Inter. Sizes and weights are based on the Rocket.Chat website. Mobile sizes apply to screens narrower than 768px.

|                |         |        |              |             |                |                                |
|----------------|---------|--------|--------------|-------------|----------------|--------------------------------|
| Style          | Desktop | Mobile | Weight       | Line height | Letter spacing | Usage                          |
| H1             | 56px    | 36px   | Bold 700     | 1.1         | -0.02em        | Hero headlines and page titles |
| H2             | 40px    | 28px   | Bold 700     | 1.2         | -0.02em        | Section headings               |
| H3             | 30px    | 22px   | Semibold 600 | 1.3         | -0.01em        | Subsection and card titles     |
| H4             | 22px    | 18px   | Semibold 600 | 1.4         | -0.01em        | Feature titles                 |
| H5             | 18px    | 16px   | Semibold 600 | 1.4         | 0              | Labels and category tags       |
| H6 (uppercase) | 14px    | 14px   | Bold 700     | 1.5         | 0.05em         | Captions and uppercase labels  |

The following specimens show how the heading styles look in practice. As you move from H1 down to H5, the size, weight and letter spacing gradually decrease, which creates a clear visual hierarchy on the page:

![](/img/d360/typography-examples%281%29.png)

------------------------------------------------------------------------

## Body text {#body-text}

Paragraphs use Inter Regular in Brand Gray for softer contrast, or Brand Dark for emphasis.

|           |         |        |             |                                     |
|-----------|---------|--------|-------------|-------------------------------------|
| Style     | Desktop | Mobile | Line height | Usage                               |
| p large   | 20px    | 18px   | 1.6         | Hero descriptions and introductions |
| p default | 18px    | 16px   | 1.6         | General body copy                   |
| p small   | 16px    | 14px   | 1.5         | Secondary text and captions         |
| p xsmall  | 14px    | 12px   | 1.5         | Fine print and metadata             |

## App type scale {#app-type-scale}

n the [Rocket.Chat](http://Rocket.Chat) app, type follows a **6px baseline grid**. All font sizes and line heights are multiples of 6px, which creates a consistent vertical rhythm.

|       |      |             |              |                             |
|-------|------|-------------|--------------|-----------------------------|
| Token | Size | Line height | Weight       | Usage                       |
| hero  | 48px | 54px        | Bold 700     | Hero titles (rarely used)   |
| h1    | 36px | 42px        | Bold 700     | Page-level headings         |
| h2    | 24px | 30px        | Bold 700     | Section headings            |
| s1    | 18px | 24px        | Semibold 600 | Subsection titles           |
| s2    | 16px | 24px        | Medium 500   | Card headers and emphasis   |
| p1    | 16px | 24px        | Regular 400  | Primary body text           |
| p2    | 14px | 24px        | Regular 400  | Secondary text and messages |
| c1    | 12px | 18px        | Medium 500   | Captions and timestamps     |
| c2    | 12px | 18px        | Regular 400  | Micro labels and badges     |
| micro | 10px | 12px        | Medium 500   | Tiny labels (use sparingly) |

------------------------------------------------------------------------

## Typography rules {#typography-rules}

1.  **Always use Inter.** It is the only typeface for web, product, print and marketing.

2.  **Set headings in Brand Dark.** Use Brand Gray for body text for softer contrast, or Brand Dark for emphasis.

3.  **Tighten large headings.** Apply negative letter spacing to H1 and H2. Use neutral or slightly positive spacing for smaller text.

4.  **Increase line height as size decreases.** Large headings use a line height of 1.1 to 1.2, and body text uses 1.5 to 1.6 for readability.

5.  **Respect the 6px grid in the app.** Line heights are always multiples of 6px: 18, 24, 30, 42 and 54px.

6.  **Use weights with purpose.** Use Bold for headings, Semibold for subheadings and emphasis, Medium for labels and Regular for body text.

7.  **Keep lines readable.** Keep paragraphs between 680 and 720px wide, which is about 65 to 75 characters per line.

8.  **Avoid light and thin weights.** Inter Light (300) and Thin (100) are not part of the Rocket.Chat type system.

------------------------------------------------------------------------

## CSS implementation {#css-implementation}

The following CSS implements the web type scale. Mobile sizes apply to screens narrower than 768px.

```
/* Headings */
h1 {
  font-family: 'Inter', sans-serif;
  font-size: 3.5rem; /* 56px */
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: #1F2329;
}
h2 {
  font-family: 'Inter', sans-serif;
  font-size: 2.5rem; /* 40px */
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #1F2329;
}
h3 {
  font-family: 'Inter', sans-serif;
  font-size: 1.875rem; /* 30px */
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: #1F2329;
}
h4 {
  font-family: 'Inter', sans-serif;
  font-size: 1.375rem; /* 22px */
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.01em;
  color: #1F2329;
}
h5 {
  font-family: 'Inter', sans-serif;
  font-size: 1.125rem; /* 18px */
  font-weight: 600;
  line-height: 1.4;
  color: #1F2329;
}
h6 {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem; /* 14px */
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #6C727A;
}

/* Body text */
p {
  font-family: 'Inter', sans-serif;
  font-size: 1.125rem; /* 18px */
  font-weight: 400;
  line-height: 1.6;
  color: #6C727A;
}
p.large  { font-size: 1.25rem; }                    /* 20px */
p.small  { font-size: 1rem;     line-height: 1.5; } /* 16px */
p.xsmall { font-size: 0.875rem; line-height: 1.5; } /* 14px */

/* Responsive: mobile breakpoint (768px) */
@media (max-width: 768px) {
  h1 { font-size: 2.25rem; }  /* 36px */
  h2 { font-size: 1.75rem; }  /* 28px */
  h3 { font-size: 1.375rem; } /* 22px */
  h4 { font-size: 1.125rem; } /* 18px */
  p  { font-size: 1rem; }     /* 16px */
  p.large { font-size: 1.125rem; }
}
```
