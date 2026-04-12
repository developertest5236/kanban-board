import type { BoardState } from "./types";

export const initialBoardState: BoardState = {
  columnOrder: ["col-1", "col-2", "col-3", "col-4", "col-5"],
  columns: {
    "col-1": {
      id: "col-1",
      title: "Backlog",
      cardIds: ["card-1", "card-2", "card-3"],
    },
    "col-2": {
      id: "col-2",
      title: "In Progress",
      cardIds: ["card-4", "card-5", "card-6"],
    },
    "col-3": {
      id: "col-3",
      title: "In Review",
      cardIds: ["card-7", "card-8"],
    },
    "col-4": {
      id: "col-4",
      title: "Blocked",
      cardIds: ["card-9", "card-10"],
    },
    "col-5": {
      id: "col-5",
      title: "Done",
      cardIds: ["card-11", "card-12"],
    },
  },
  cards: {
    "card-1": {
      id: "card-1",
      title: "Implement user settings page",
      details:
        "Build a settings page allowing users to update their profile, notification preferences, and account details. Should include form validation and a success toast on save.",
    },
    "card-2": {
      id: "card-2",
      title: "Add CSV export feature",
      details:
        "Allow users to export their data as a CSV file. The export should include all visible columns and respect any active filters.",
    },
    "card-3": {
      id: "card-3",
      title: "Design mobile layout",
      details:
        "Create responsive breakpoints for the dashboard. Priority is the main table view and the card detail modal.",
    },
    "card-4": {
      id: "card-4",
      title: "Authentication flow redesign",
      details:
        "Redesign the login, registration, and password reset screens based on the new design system. Needs to support both email/password and OAuth providers.",
    },
    "card-5": {
      id: "card-5",
      title: "Database migration script",
      details:
        "Write and test the migration to add the new audit log table. Must include a rollback path and be tested against a copy of production data.",
    },
    "card-6": {
      id: "card-6",
      title: "API rate limiting",
      details:
        "Implement per-user rate limiting on the public API endpoints. Use a sliding window algorithm and return proper 429 responses with Retry-After headers.",
    },
    "card-7": {
      id: "card-7",
      title: "Fix payment processing bug",
      details:
        "Stripe webhooks are occasionally failing to update subscription status. Investigated and traced to a race condition in the webhook handler. PR is ready for review.",
    },
    "card-8": {
      id: "card-8",
      title: "Update onboarding flow",
      details:
        "The new onboarding checklist is implemented and has been through one round of feedback. Needs a final design review before merging.",
    },
    "card-9": {
      id: "card-9",
      title: "Third-party analytics integration",
      details:
        "Blocked waiting for credentials from the analytics vendor. Ticket raised with procurement. Expected resolution by end of sprint.",
    },
    "card-10": {
      id: "card-10",
      title: "Performance optimization",
      details:
        "The dashboard query is slow under load but we need production profiling data to confirm the bottleneck. Waiting for APM access to be provisioned.",
    },
    "card-11": {
      id: "card-11",
      title: "Initial project setup",
      details:
        "Repository created, CI/CD pipelines configured, staging environment provisioned, and team onboarded to the branching strategy.",
    },
    "card-12": {
      id: "card-12",
      title: "Design system tokens",
      details:
        "Color palette, typography scale, spacing system, and component variants have been finalized and documented in Figma.",
    },
  },
};
