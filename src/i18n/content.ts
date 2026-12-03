/**
 * All user facing copy lives here as plain English source strings.
 * The build script translates these into every supported locale, and the
 * runtime looks them up by their English text.
 */

export const UI = {
  navAllCalculators: "All Calculators",
  navAbout: "About",
  navContact: "Contact",
  navHome: "Home",

  footerTagline:
    "Free online calculators for health, finance, maths, geometry and everyday conversions. Every calculator is free and needs no sign-up.",
  footerPopular: "Popular Calculators",
  footerLegal: "Legal",
  footerAboutUs: "About Us",
  footerPrivacy: "Privacy Policy",
  footerTerms: "Terms of Use",
  footerDisclaimer: "Disclaimer",
  footerRights: "All rights reserved.",

  homeTitle: "All Free Online Calculators in One Place",
  homeSubtitle:
    "Health, finance, maths, geometry and unit conversions — {n} calculators that give you instant and accurate results. No sign-up, no fees.",
  homeCtaAll: "Browse all calculators",
  homeCtaTry: "Try the EMI calculator",
  homePopularTitle: "Popular calculators",
  homeWhyTitle: "Why CalcHub? Results you can trust",
  homeWhyFreeTitle: "100% free",
  homeWhyFreeText:
    "Every calculator is free — no login, no subscription and no hidden charges.",
  homeWhyInstantTitle: "Instant results",
  homeWhyInstantText:
    "Results update as soon as you change a value, so there is nothing to re-click.",
  homeWhyMobileTitle: "Mobile friendly",
  homeWhyMobileText:
    "Works smoothly on phones, tablets and laptops, and loads fast.",
  homeSearchPlaceholder: "Search calculators — EMI, BMI, GST, age...",
  homeNoResults: "No calculator found. Try a different keyword.",

  allTitle: "All Calculators",
  allSubtitle: "{n} free calculators across {c} categories.",

  calcInputs: "Inputs",
  calcResult: "Result",
  calcReset: "Reset",
  calcLiveNote: "Results update instantly as you change your inputs.",
  calcHowToTitle: "How to use the {name} calculator",
  calcHowToP1:
    "Enter your values in the fields above — the result updates instantly. Everything runs in your browser and nothing is stored on a server.",
  calcHowToP2:
    "Bookmark this page for quick access, or explore all calculators to find more tools.",
  calcFaqTitle: "Frequently asked questions",
  calcRelatedTitle: "Related calculators",
  calcCategory: "Category",

  notFoundTitle: "Page not found",
  notFoundText:
    "The page you are looking for may have moved or been removed. Pick a calculator below.",
  notFoundCta: "Browse all calculators",
} as const;

export type PageContent = {
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  intro?: string;
  sections: { heading: string; paragraphs: string[]; items?: string[] }[];
};

export const PAGES: Record<string, PageContent> = {
  about: {
    metaTitle: "About CalcHub — Our Story & Mission",
    metaDescription:
      "CalcHub is a free online calculator website with instant, accurate results for health, finance, maths and geometry tasks, with no sign-up needed.",
    title: "About CalcHub",
    intro:
      "CalcHub is a free online calculator website where you can get instant and accurate results for health, finance, maths, geometry, conversions and everyday tasks — no sign-up required.",
    sections: [
      {
        heading: "Our mission",
        paragraphs: [
          "Most calculator sites today are full of ads, pop-ups and sign-up forms, and you often have to jump between several websites for a single calculation. CalcHub is the simple answer: a clean, fast and completely free platform where every calculator has its own permanent page, so you can bookmark it or share it with anyone.",
        ],
      },
      {
        heading: "How we work",
        paragraphs: [],
        items: [
          "Every formula follows standard mathematical and financial conventions.",
          "Results update instantly as you change your inputs.",
          "We do not collect, store or sell any personal data.",
          "The site is mobile friendly, fast loading and accessible.",
        ],
      },
      {
        heading: "Our team",
        paragraphs: [
          "CalcHub is a small independent team working across maths, finance and web development. We believe reliable tools need accuracy first, not extra features.",
        ],
      },
      {
        heading: "Feedback",
        paragraphs: [
          "If a calculator is not working as expected, or you want to see a new one, please get in touch through our contact page — we try to implement every piece of feedback.",
        ],
      },
    ],
  },

  contact: {
    metaTitle: "Contact Us — CalcHub",
    metaDescription:
      "Get in touch with CalcHub — request a new calculator, report a mistake or ask about advertising and partnerships.",
    title: "Contact Us",
    intro:
      "Need to get in touch about anything? You can reach us using any of the details below.",
    sections: [
      {
        heading: "General support",
        paragraphs: [
          "Email: support@calchub.example",
          "We usually reply to support emails within 2 to 3 working days.",
        ],
      },
      {
        heading: "Request a new calculator",
        paragraphs: [
          "Email: suggest@calchub.example",
          "Suggestions from users are the most useful thing for us, so please send yours.",
        ],
      },
      {
        heading: "Advertising",
        paragraphs: [
          "Email: ads@calchub.example",
          "For website advertising and partnerships.",
        ],
      },
      {
        heading: "Privacy and legal",
        paragraphs: [
          "Email: legal@calchub.example",
          "For data removal requests and legal queries.",
        ],
      },
      {
        heading: "Before you write",
        paragraphs: [
          "Please include your email address so that we are able to reply to you.",
        ],
      },
    ],
  },

  privacy: {
    metaTitle: "Privacy Policy — CalcHub",
    metaDescription:
      "How CalcHub collects, uses and shares data, which cookies we use, how advertising works and what rights you have.",
    title: "Privacy Policy",
    intro:
      "CalcHub takes your privacy seriously. This policy explains what information is collected, used and shared when you use our website.",
    sections: [
      {
        heading: "1. What data we collect",
        paragraphs: [
          "Our calculators run entirely inside your browser. The values you enter are never stored, logged or transmitted to our servers — everything is processed on your own device.",
          "We do not collect personal information such as your name, email address or phone number, because the site has no login or sign-up system.",
        ],
      },
      {
        heading: "2. Cookies and local storage",
        paragraphs: [
          "The site may use a small number of non-personal cookies or browser storage entries, for example to remember your preferred language or theme. You can delete these at any time from your browser settings.",
        ],
      },
      {
        heading: "3. Advertising and third-party networks",
        paragraphs: [
          "We may display advertising from third-party networks such as Google AdSense. These networks may use cookies to serve ads based on your prior visits to this or other websites.",
          "You can opt out of personalised advertising in your Google Ads settings, and you can manage third-party vendor cookies for participating ad networks at aboutads.info and youronlinechoices.com.",
          "For more information about how Google uses data from sites that use its services, see the Google partner sites policy.",
        ],
      },
      {
        heading: "4. Log data",
        paragraphs: [
          "Like every website, our hosting provider records technical data such as your IP address, browser type, the pages you visited, the referring site and timestamps. This is used for security and to monitor performance.",
        ],
      },
      {
        heading: "5. Sharing of data",
        paragraphs: [
          "We never sell your data. It is only processed by our hosting provider and by advertising partners, each of which follows its own privacy policy.",
        ],
      },
      {
        heading: "6. Your rights",
        paragraphs: [
          "Under the GDPR and CCPA you can request access to, correction of or deletion of your data. Please contact us and we will action your request.",
        ],
      },
      {
        heading: "7. Changes to this policy",
        paragraphs: [
          "We may update this policy from time to time. The date at the top of this page always shows the latest version.",
        ],
      },
    ],
  },

  terms: {
    metaTitle: "Terms of Use — CalcHub",
    metaDescription:
      "The rules for using CalcHub: acceptable use, accuracy of results, intellectual property and limitation of liability.",
    title: "Terms of Use",
    intro:
      "By using CalcHub you agree to these terms. Please read them before you use the website.",
    sections: [
      {
        heading: "1. Use of the site",
        paragraphs: [
          "The website is intended for personal and non-commercial use. You are welcome to share the results in your own projects, blog posts or social media.",
        ],
      },
      {
        heading: "2. Accuracy of results",
        paragraphs: [
          "Every calculator is based on standard formulas, but the results depend entirely on the values you enter. Always consult a qualified professional before making financial, medical or legal decisions.",
        ],
      },
      {
        heading: "3. Intellectual property",
        paragraphs: [
          "The content, layout, logo and code of this website belong to CalcHub. Copying or reproducing it without permission is not allowed.",
        ],
      },
      {
        heading: "4. Advertising",
        paragraphs: [
          "Third-party advertisements may appear on the site. We are not responsible for the content or the products of those advertisers.",
        ],
      },
      {
        heading: "5. Limitation of liability",
        paragraphs: [
          "The website is provided on an as-is basis. We are not liable for any loss or damage arising from the use of this website.",
        ],
      },
      {
        heading: "6. Changes to these terms",
        paragraphs: [
          "We may update these terms at any time. Continuing to use the website means that you accept the updated version.",
        ],
      },
    ],
  },

  disclaimer: {
    metaTitle: "Disclaimer — CalcHub",
    metaDescription:
      "CalcHub results are for general information only and are not a substitute for medical, financial, tax or legal advice.",
    title: "Disclaimer",
    intro:
      "All results provided on CalcHub are for general information only. They do not constitute medical, financial, tax, legal or professional advice.",
    sections: [
      {
        heading: "Please note",
        paragraphs: [],
        items: [
          "Financial calculators such as EMI, SIP, interest and salary give approximations — actual bank terms, fees and tax treatment may differ.",
          "Health calculators such as BMI and calorie needs are not medical diagnoses. Please speak to a qualified doctor.",
          "If you enter the wrong values, the result will be wrong too, so please double-check your inputs.",
          "The site contains advertising and external links whose content we do not control.",
        ],
      },
    ],
  },
};

export const NOT_FOUND = {
  code: "404",
  title: UI.notFoundTitle,
  text: UI.notFoundText,
  cta: UI.notFoundCta,
};
