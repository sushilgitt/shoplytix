// Public privacy policy page, linked from the app listing.
export const loader = () => null;

const LAST_UPDATED = "November 30, 2026";
const CONTACT_EMAIL = "admin@shoplytix.site";

// Each section: a heading plus optional paragraphs and bullet items.
const SECTIONS = [
  {
    title: "1. About this policy",
    paragraphs: [
      'Shoplytix ("we", "the app") is a visitor analytics app for Shopify stores. It helps merchants understand how visitors use their storefront through anonymous analytics, session recordings, heatmaps and on-site surveys. This policy explains what the app collects, why, and how long it is kept.',
    ],
  },
  {
    title: "2. Our role",
    paragraphs: [
      "Each merchant who installs Shoplytix decides what it tracks and how long data is kept, using the settings in the app. For storefront visitor data, the merchant is the controller and Shoplytix processes that data on the merchant's behalf.",
    ],
  },
  {
    title: "3. Information we collect",
    paragraphs: [
      "Storefront visitors (through the Shoplytix tracker added to the merchant's theme):",
    ],
    items: [
      "Random visitor and session identifiers created in the visitor's browser. They are not linked to a name, email address, or customer account.",
      "Pages viewed, page titles, time on page, and scroll depth.",
      "Clicks: the position of the click on the page, and a short description of the clicked element (its tag, id, and class names). We do not record the text of clicked elements.",
      "Device type, browser, operating system, screen size, language, and approximate region derived from the visitor's timezone.",
      "The referring page address and the landing page path.",
      "Session recordings: a replay of page content and interactions. All form input values are masked, so text typed into fields is not captured.",
      "Survey answers the visitor chooses to submit. Answers may contain personal information if the visitor writes it.",
    ],
    after:
      "Merchant staff: when a staff member uses the app, Shopify provides their name and email address, which we store to manage their session.",
  },
  {
    title: "4. Information we do not collect",
    items: [
      "IP addresses are not stored in our database.",
      "Names, email addresses, or phone numbers of visitors, unless a visitor types them into a survey answer.",
      "Payment or card details. Shoplytix runs only on the merchant's storefront theme and does not run on Shopify's hosted checkout pages.",
      "Precise location.",
    ],
  },
  {
    title: "5. Cookies and browser storage",
    paragraphs: [
      "The tracker stores two identifiers in the visitor's browser: a persistent random visitor identifier in localStorage, and a session identifier in sessionStorage that expires after 30 minutes of inactivity. The tracker does not set third-party cookies and does not load third-party scripts.",
    ],
  },
  {
    title: "6. How we use information",
    paragraphs: [
      "We use the information to show merchants their analytics, session replays, heatmaps, and survey results, and to operate and secure the app. We do not sell visitor data, use it for advertising, or share it for third parties' marketing.",
    ],
  },
  {
    title: "7. Service providers",
    paragraphs: [
      "We use a hosting provider to run the app and its database: [hosting provider name and location]. Visitor data is not shared with any other third party.",
    ],
  },
  {
    title: "8. Retention and deletion",
    items: [
      "Merchants choose how long visitor data is kept, from 7 to 365 days (30 days by default). Older data is deleted automatically.",
      "When a merchant uninstalls the app, all data for that shop is deleted.",
      "When Shopify sends a shop redaction request, all data for that shop is deleted.",
      `Shoplytix does not store data that identifies a specific customer. We acknowledge Shopify's customer data request and customer redaction webhooks. Survey answers a visitor wrote can be removed on request to ${CONTACT_EMAIL}.`,
    ],
  },
  {
    title: "9. Security",
    paragraphs: [
      "Data is transmitted over encrypted connections (HTTPS). Storefront requests are verified by Shopify's app proxy. The database is not reachable from the internet.",
    ],
  },
  {
    title: "10. Children",
    paragraphs: [
      "Shoplytix is not directed to children under 13, and we do not knowingly collect data from them.",
    ],
  },
  {
    title: "11. Your choices",
    items: [
      "Visitors can clear their browser storage to reset their identifiers, or leave the site.",
      "Merchants control tracking in the app's Settings, including sample rate, retention period, and excluded paths.",
      "For access or deletion requests about a store's visitors, contact the store you visited, which is the controller of that data.",
    ],
  },
  {
    title: "12. Changes",
    paragraphs: [
      "We will update this page and its date when this policy changes.",
    ],
  },
  {
    title: "13. Contact",
    paragraphs: ["Shoplytix", CONTACT_EMAIL],
  },
];

const wrap = {
  maxWidth: 760,
  margin: "0 auto",
  padding: "48px 24px",
  fontFamily: "Manrope, system-ui, sans-serif",
  color: "#111827",
  lineHeight: 1.65,
  fontSize: 14.5,
};

const h2Style = { fontSize: 17, fontWeight: 700, margin: "28px 0 8px" };

export default function Privacy() {
  return (
    <div style={wrap}>
      <h1 style={{ fontSize: 26, fontWeight: 800, margin: "0 0 4px" }}>
        Shoplytix Privacy Policy
      </h1>
      <p style={{ color: "#6b7280", margin: "0 0 8px" }}>Last updated: {LAST_UPDATED}</p>

      {SECTIONS.map((s) => (
        <section key={s.title}>
          <h2 style={h2Style}>{s.title}</h2>
          {(s.paragraphs || []).map((p, i) => (
            <p key={i} style={{ margin: "0 0 10px" }}>
              {p}
            </p>
          ))}
          {s.items ? (
            <ul style={{ margin: "0 0 10px", paddingLeft: 22 }}>
              {s.items.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          ) : null}
          {s.after ? <p style={{ margin: "0 0 10px" }}>{s.after}</p> : null}
        </section>
      ))}
    </div>
  );
}
