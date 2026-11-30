// /app/plans — shows the plans for this app and the merchant's current plan.
// Plan selection, upgrades and downgrades happen on Shopify's hosted page
// (managed pricing), so the buttons open that page outside the app iframe.
import { useLoaderData } from "react-router";
import { Page } from "@shopify/polaris";
import { authenticate } from "../shopify.server";
import {
  billingEnabled,
  getSubscription,
  PLANS,
  planSelectionUrl,
} from "../lib/billing.server";

export const loader = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const subscription = await getSubscription(admin, session);
  return {
    enabled: billingEnabled(),
    current: subscription.planHandle || null,
    trialEndsAt: subscription.trialEndsAt || null,
    planUrl: planSelectionUrl(session.shop),
    plans: Object.entries(PLANS).map(([handle, plan]) => ({ handle, ...plan })),
  };
};

// Every plan includes the full feature set; plans differ only in price.
const INCLUDED = [
  "Analytics dashboard and conversion funnel",
  "Session recordings with input masking",
  "Click and scroll heatmaps",
  "On-site surveys and response analytics",
  "Configurable data retention and sampling",
];

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: 14,
};

const cardStyle = (isCurrent) => ({
  background: "#fff",
  border: `1.5px solid ${isCurrent ? "var(--st-primary)" : "var(--st-grid)"}`,
  borderRadius: 14,
  padding: 22,
  display: "flex",
  flexDirection: "column",
  gap: 14,
  boxShadow: isCurrent ? "0 0 0 4px var(--st-primary-soft)" : "var(--st-shadow)",
});

export default function Plans() {
  const { enabled, current, trialEndsAt, planUrl, plans } = useLoaderData();
  const currentPlan = plans.find((p) => p.handle === current);

  return (
    <Page fullWidth>
      <div className="st-hero" style={{ padding: "20px 28px" }}>
        <h1>Plans</h1>
        <p>Choose the plan that fits your store. Every plan includes all features.</p>
      </div>

      {!enabled ? (
        <div className="st-panel" style={{ marginBottom: 14 }}>
          <h3 className="st-panel-title">Billing is not connected yet</h3>
          <p className="st-panel-sub">
            Every store has full access until billing is switched on for this app.
          </p>
        </div>
      ) : currentPlan ? (
        <div className="st-panel" style={{ marginBottom: 14 }}>
          <h3 className="st-panel-title">
            Current plan: {currentPlan.name} (${currentPlan.price}/month)
          </h3>
          <p className="st-panel-sub">
            {trialEndsAt
              ? `Free trial ends ${new Date(trialEndsAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}.`
              : "Your subscription is active."}
          </p>
        </div>
      ) : (
        <div className="st-panel" style={{ marginBottom: 14 }}>
          <h3 className="st-panel-title">No active plan</h3>
          <p className="st-panel-sub">Choose a plan below to start using Shoplytix.</p>
        </div>
      )}

      <div style={grid}>
        {plans.map((plan) => {
          const isCurrent = plan.handle === current;
          return (
            <div key={plan.handle} style={cardStyle(isCurrent)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: "var(--st-ink)" }}>{plan.name}</span>
                {isCurrent ? <span className="st-pill st-pill-indigo">Current</span> : null}
              </div>
              <div>
                <span style={{ fontSize: 32, fontWeight: 800, color: "var(--st-ink)" }}>${plan.price}</span>
                <span style={{ fontSize: 13, color: "var(--st-muted)" }}> / month</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "var(--st-ink-2)", lineHeight: 1.7 }}>
                {INCLUDED.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div style={{ marginTop: "auto" }}>
                {isCurrent ? (
                  <button className="st-btn st-btn-ghost" disabled style={{ width: "100%" }}>
                    Current plan
                  </button>
                ) : !enabled ? (
                  <button className="st-btn st-btn-ghost" disabled style={{ width: "100%" }}>
                    Available soon
                  </button>
                ) : (
                  <a
                    className="st-btn st-btn-primary"
                    href={planUrl}
                    target="_top"
                    rel="noreferrer"
                    style={{ width: "100%", textAlign: "center", display: "block", boxSizing: "border-box" }}
                  >
                    {current ? "Switch to " : "Choose "}
                    {plan.name}
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ height: 20 }} />
    </Page>
  );
}
