import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  LevelFormat,
  Packer,
  Paragraph,
  TabStopType,
  TextRun,
} from "docx";
import { locales, isLocale, type Locale } from "@/lib/i18n";
import { translations } from "@/content/translations";
import { person, contact, siteConfig } from "@/content/site";
import { cvContent, type CVEntry, type LocalizedText } from "@/content/cv";

/**
 * Downloadable Word version of the CV, built from the same content as
 * the CV page so the two never drift apart. Rendered once at build time.
 */
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const FONT = "Calibri";
const TEXT = "1A1A1A";
const MUTED = "5C5C5C";
// A4 width minus 2 cm margins on each side, in twips
const CONTENT_WIDTH = 11906 - 2 * 1134;

function sectionHeading(label: string) {
  return new Paragraph({
    spacing: { before: 320, after: 140 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC", space: 4 } },
    children: [new TextRun({ text: label, bold: true, size: 24, color: TEXT })],
  });
}

function entryParagraphs(entry: CVEntry, lang: Locale) {
  return [
    new Paragraph({
      keepNext: true,
      spacing: { before: 180 },
      tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_WIDTH }],
      children: [
        new TextRun({ text: entry.role[lang], bold: true, color: TEXT }),
        new TextRun({ text: `\t${entry.timeline[lang]}`, color: MUTED, size: 20 }),
      ],
    }),
    new Paragraph({
      keepNext: entry.bullets.length > 0,
      spacing: { after: 60 },
      children: [new TextRun({ text: entry.org, color: MUTED })],
    }),
    ...entry.bullets.map(
      (bullet) =>
        new Paragraph({
          numbering: { reference: "cv-bullets", level: 0 },
          spacing: { after: 40 },
          children: [new TextRun({ text: bullet[lang], color: TEXT })],
        })
    ),
  ];
}

function inlineList(items: LocalizedText[], lang: Locale) {
  return new Paragraph({
    children: [new TextRun({ text: items.map((item) => item[lang]).join(" · "), color: TEXT })],
  });
}

function buildDocument(lang: Locale) {
  const t = translations[lang];

  return new Document({
    creator: person.name,
    title: `CV – ${person.name}`,
    styles: {
      default: { document: { run: { font: FONT, size: 21 }, paragraph: { spacing: { line: 276 } } } },
    },
    numbering: {
      config: [
        {
          reference: "cv-bullets",
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: "•",
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 360, hanging: 240 } } },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {
          page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } },
        },
        children: [
          new Paragraph({
            children: [new TextRun({ text: person.name, bold: true, size: 48, color: TEXT })],
          }),
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({ text: `${person.role} · ${person.location[lang]}`, color: MUTED }),
            ],
          }),
          new Paragraph({
            spacing: { after: 200 },
            children: [
              new ExternalHyperlink({
                link: `mailto:${contact.email}`,
                children: [new TextRun({ text: contact.email, color: TEXT })],
              }),
              new TextRun({ text: "  ·  ", color: MUTED }),
              new ExternalHyperlink({
                link: contact.phone.href,
                children: [new TextRun({ text: contact.phone.display[lang], color: TEXT })],
              }),
            ],
          }),
          new Paragraph({
            children: [new TextRun({ text: cvContent.summary[lang], color: TEXT })],
          }),
          new Paragraph({
            spacing: { before: 120 },
            children: [
              new TextRun({ text: `${t.cvPortfolio} `, color: TEXT }),
              new ExternalHyperlink({
                link: `${siteConfig.url}/${lang}`,
                children: [
                  new TextRun({ text: new URL(siteConfig.url).host, bold: true, color: TEXT }),
                ],
              }),
            ],
          }),

          sectionHeading(t.cvExperienceHeading),
          ...cvContent.experience.flatMap((entry) => entryParagraphs(entry, lang)),

          sectionHeading(t.cvEducationHeading),
          ...cvContent.education.flatMap((entry) => entryParagraphs(entry, lang)),

          sectionHeading(t.cvMethodsHeading),
          inlineList(cvContent.methods, lang),

          sectionHeading(t.cvToolsHeading),
          inlineList(cvContent.tools, lang),

          sectionHeading(t.cvSkillsHeading),
          inlineList(cvContent.skills, lang),

          sectionHeading(t.cvLanguagesHeading),
          ...cvContent.languages.map(
            (language) =>
              new Paragraph({
                children: [
                  new TextRun({ text: `${language.name[lang]}: `, color: TEXT }),
                  new TextRun({ text: language.level[lang], color: MUTED }),
                ],
              })
          ),
        ],
      },
    ],
  });
}

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });

  const buffer = await Packer.toBuffer(buildDocument(lang));

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="john-akerberg-cv-${lang}.docx"`,
    },
  });
}
