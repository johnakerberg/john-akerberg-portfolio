import type { Locale } from "@/lib/i18n";

export type LocalizedText = Record<Locale, string>;

function text(sv: string, en: string): LocalizedText {
  return { sv, en };
}

export type CVEntry = {
  role: LocalizedText;
  org: string;
  timeline: LocalizedText;
  bullets: LocalizedText[];
};

export type CVLanguage = {
  name: LocalizedText;
  level: LocalizedText;
};

export const cvContent = {
  summary: text(
    "UX-researcher och UX/produktdesigner från Göteborg med fokus på välfärdsteknik, tillgänglighet och tjänster för kommunala verksamheter. Jag planerar och genomför förstudier, kundintervjuer, behovsanalyser och användartester, och omsätter insikterna till beslutsunderlag, flödesbeskrivningar och konkreta designlösningar. Sedan 2019 arbetar jag dessutom med kunddialog, kundservice och försäljning, och jag har erfarenhet av marknadsföring, sociala medier och kundkontakter. Det gör att jag trivs i rollen där analys möter kund.",
    "UX researcher and UX/product designer based in Gothenburg, focused on welfare technology, accessibility and services for municipal organizations. I plan and run pre-studies, customer interviews, needs analyses and usability tests, and turn the insights into decision support, flow descriptions and concrete design solutions. Since 2019 I have also worked in customer dialogue, customer service and sales, and I have experience in marketing, social media and customer contacts. That's why I thrive in roles where analysis meets the customer."
  ),
  experience: [
    {
      role: text("UX / Produktdesigner (LIA)", "UX / Product Designer (Internship)"),
      org: "Sensapp",
      timeline: text("Vår 2026", "Spring 2026"),
      bullets: [
        text(
          "Drev en förstudie för Digital Care från planering till färdigt resultat enligt Design Thinking: definierade metod och omfattning, genomförde intervjuer och behovsanalyser med kommunala användare.",
          "Drove a pre-study for Digital Care from planning to finished result using Design Thinking: defined method and scope, and conducted interviews and needs analyses with municipal users."
        ),
        text(
          "Analyserade och sammanställde insikterna i en kravspecifikation som blev beslutsunderlag för vidareutvecklingen, bland annat en ny översiktsdashboard för en kommuns enhetsflotta.",
          "Analyzed and synthesized the insights into a requirements specification that became decision support for further development, including a new overview dashboard for a municipality's device fleet."
        ),
        text(
          "Gjorde om gränssnittet i Bubblan med fokus på tillgänglighet för seniora användare och ledde UX-arbetet för anhörigappen.",
          "Redesigned the Bubblan interface with a focus on accessibility for senior users, and led UX work on the companion app."
        ),
        text(
          "Visualiserade flöden och presenterade resultat för intressenter i Figma, FigJam och PowerPoint.",
          "Visualized flows and presented results to stakeholders in Figma, FigJam and PowerPoint."
        ),
        text(
          "Bidrog till underlaget som tog Sensapp in på Addas ramavtal \"Digital trygghetstjänst för ordinärt boende 2025\" (offentlig upphandling och försäljning av system till kommuner).",
          "Contributed to the submission that brought Sensapp onto Adda's framework agreement \"Digital trygghetstjänst för ordinärt boende 2025\" (public procurement and sales of systems to municipalities)."
        ),
        text(
          "Arbetade även med marknadsföring, sociala medier och kundkontakter.",
          "Also worked with marketing, social media and customer contacts."
        ),
      ],
    },
    {
      role: text("UX / Produktdesigner (LIA)", "UX / Product Designer (Internship)"),
      org: "Digalog / Digital Dimension Sverige AB",
      timeline: text("2025", "2025"),
      bullets: [
        text(
          "Tjänsteutveckling från idé till lansering: tog trygghetsklockan IRIS och anhörigappen från wireframes till lansering på App Store och Google Play.",
          "Service development from idea to launch: took the IRIS safety watch and companion app from wireframes to launch on the App Store and Google Play."
        ),
        text(
          "Genomförde användartester och pilottester på plats med äldre användare, och kartlade onboarding och användarflöden.",
          "Ran usability tests and on-site pilot tests with older users, and mapped onboarding and user flows."
        ),
        text("Byggde upp ett designsystem i Figma.", "Built a design system in Figma."),
        text(
          "Arbetade även med marknadsföring, sociala medier och kundkontakter.",
          "Also worked with marketing, social media and customer contacts."
        ),
      ],
    },
    {
      role: text(
        "Butiksmedarbetare – kunddialog, kundservice och försäljning",
        "Retail Sales Associate – customer dialogue, customer service and sales"
      ),
      org: "Circle K, Munkebäck / Mölnlycke / Uppsala",
      timeline: text("Periodvis, 2019–pågående", "Periodically, 2019–present"),
      bullets: [
        text("Daglig kunddialog och kundservice sedan 2019.", "Daily customer dialogue and customer service since 2019."),
        text("Försäljning och merförsäljning i kundmötet.", "Sales and upselling in customer interactions."),
        text(
          "Öppning och stängning av butik, kassaansvar och påfyllning.",
          "Store opening and closing, cash register responsibility and restocking."
        ),
        text("Introducerade och lärde upp nya medarbetare.", "Onboarded and trained new colleagues."),
      ],
    },
    {
      role: text("Padelcoach", "Padel Coach"),
      org: "Padelson Academy",
      timeline: text("Hösten 2022–våren 2023", "Autumn 2022–spring 2023"),
      bullets: [
        text(
          "Ledde gruppträningar och privatlektioner för barn 6–13 år, med vana att leda grupper och förklara tydligt.",
          "Led group sessions and private lessons for children aged 6–13, used to leading groups and explaining things clearly."
        ),
      ],
    },
    {
      role: text("Lagerarbetare / Truckförare", "Warehouse Worker / Forklift Driver"),
      org: "Baby World, Uppsala",
      timeline: text("Hösten 2022–sommaren 2023", "Autumn 2022–summer 2023"),
      bullets: [
        text(
          "Orderplockning, lastning/lossning och intern logistik. Körde truck (kategori A).",
          "Order picking, loading/unloading, and internal logistics. Operated forklifts (License A)."
        ),
      ],
    },
    {
      role: text("Institutionstekniker (tidigare djurtekniker)", "Institution Technician (formerly Animal Technician)"),
      org: "Göteborgs universitet",
      timeline: text("Periodvis 2014–2021, sommaren 2026", "Periodically 2014–2021, summer 2026"),
      bullets: [
        text(
          "Ansvar för daglig skötsel, hälsokontroller och dokumentation enligt strikta rutiner.",
          "Responsible for daily care, health checks and documentation according to strict procedures."
        ),
        text("Utbildade personal i rutiner och säkerhet.", "Trained staff in procedures and safety."),
      ],
    },
  ] satisfies CVEntry[],
  education: [
    {
      role: text("UX-design (Yrkeshögskola, 400 YH-poäng)", "UX Design (Higher Vocational Education)"),
      org: "IT-Högskolan Göteborg",
      timeline: text("2024–2026", "2024–2026"),
      bullets: [
        text(
          "Examensarbete: \"Att designa för den man inte når\", en studie om användarcentrering inom välfärdsteknik.",
          "Thesis: \"Designing for the one you can't reach,\" a study on user-centered design within welfare technology."
        ),
      ],
    },
    {
      role: text("Veterinärmedicin", "Veterinary Medicine"),
      org: "Sveriges lantbruksuniversitet",
      timeline: text("2018–2019", "2018–2019"),
      bullets: [],
    },
    {
      role: text("Gymnasium", "Upper Secondary School"),
      org: "August Kobbes Gymnasium",
      timeline: text("Examen 2013", "Graduated 2013"),
      bullets: [],
    },
  ] satisfies CVEntry[],
  methods: [
    text("Förstudier och behovsanalyser", "Pre-studies and needs analysis"),
    text("Kundintervjuer och användarintervjuer", "Customer interviews and user interviews"),
    text("Fältstudier och observationer", "Field studies and observation"),
    text("Användartester och pilottester", "Usability testing and pilot testing"),
    text("Kvalitativ och kvantitativ analys", "Qualitative and quantitative analysis"),
    text("Flödesbeskrivningar och kundresor", "Flow descriptions and customer journeys"),
    text("Beslutsunderlag och presentationer", "Decision support and presentations"),
    text("Design Thinking", "Design Thinking"),
  ],
  tools: [
    text("Figma", "Figma"),
    text("FigJam", "FigJam"),
    text("Framer", "Framer"),
    text("PowerPoint", "PowerPoint"),
    text("Photoshop", "Photoshop"),
    text("HTML", "HTML"),
    text("CSS", "CSS"),
    text(
      "JavaScript/TypeScript (AI-assisterad prototyping med Claude)",
      "JavaScript/TypeScript (AI-assisted prototyping with Claude)"
    ),
  ],
  skills: [
    text("UX/UI-design", "UX/UI design"),
    text("Prototyping", "Prototyping"),
    text("Användarresearch & användartester", "User research & usability testing"),
    text("Problemlösning", "Problem solving"),
    text("Samarbete i team", "Team collaboration"),
    text("Undervisning & coaching", "Teaching & coaching"),
    text("Truckkort (kategori A, B)", "Forklift license (category A, B)"),
    text("Körkort (kategori B)", "Driver's license (category B)"),
  ],
  languages: [
    { name: text("Svenska", "Swedish"), level: text("Flytande", "Fluent") },
    { name: text("Engelska", "English"), level: text("Flytande", "Fluent") },
    { name: text("Spanska", "Spanish"), level: text("Grundläggande", "Basic") },
  ] satisfies CVLanguage[],
};
