// scripts/seed-care-plans.ts
// Adds (or updates) the four care-plan rows that /care-plans sells.
// Prices live in SubscriptionPlan, never in page code (CAMPAIGN-PAGES.md s4).
//
// Run from the project root:
//   npx ts-node --project tsconfig.scripts.json scripts/seed-care-plans.ts --dry-run
//   npx ts-node --project tsconfig.scripts.json scripts/seed-care-plans.ts
//
// It reads DATABASE_URL from .env.local (or .env). Safe to run twice: each row
// is matched on name + medicationType and updated in place, never duplicated.
// After seeding, prices and names can be changed in Admin > Plans > Care Plans.
//
// allowMultiplePurchase is true on all four rows. The funnel is assessment or
// consultation first, then a plan, and /api/payment/create-order blocks a second
// purchase while an earlier one is ACTIVE unless the plan being bought allows it.

import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();

// lib/prisma builds its pool from DATABASE_URL when it is first imported, so it
// is imported inside main(), after the env files above have been loaded.

const CARE_PLAN = "CARE_PLAN";
const DRY_RUN = process.argv.includes("--dry-run");

type Row = {
  name: string;
  description: string;
  price: number;
  durationDays: number;
  displayOrder: number;
  isFeatured: boolean;
  features: string[];
};

const rows: Row[] = [
  {
    name: "Lean Start - 3-Month Care Plan",
    description: "Doctor-led medical weight loss care plan for 3 months. Medicines are billed separately.",
    price: 18998,
    durationDays: 90,
    displayOrder: 1,
    isFeatured: false,
    features: [
      "Comprehensive blood test x 1",
      "Doctor consultations x 3",
      "Dietitian consultations x 6",
      "Smart scale (yours to keep)",
      "Cult Pass Home",
      "Regular follow-ups",
    ],
  },
  {
    name: "Lean Pro - 6-Month Care Plan",
    description: "Doctor-led medical weight loss care plan for 6 months, with the Six-Month Results Promise on a first six-month plan. Medicines are billed separately.",
    price: 28998,
    durationDays: 180,
    displayOrder: 2,
    isFeatured: true,
    features: [
      "Comprehensive blood test x 2",
      "Doctor consultations x 8",
      "Unlimited dietitian support",
      "Smart scale (yours to keep)",
      "Cult Pass Home for 6 months",
      "Dedicated health coach",
      "10% Results Promise on your first six-month plan (T&C apply)",
    ],
  },
  {
    name: "Weight Loss Assessment",
    description: "60+ parameter blood test, doctor consultation and health coach call. Separate from the care plans.",
    price: 1399,
    durationDays: 15,
    displayOrder: 3,
    isFeatured: false,
    features: [
      "60+ parameter blood test, incl. PCOS/PCOD, amylase and cortisol",
      "Doctor consultation",
      "Health coach call",
    ],
  },
  {
    name: "Doctor Consultation",
    description: "One-on-one consultation with an MD Internal Medicine doctor or obesity super specialist. Separate from the care plans.",
    price: 449,
    durationDays: 7,
    displayOrder: 4,
    isFeatured: false,
    features: [
      "One-on-one doctor consultation (MD Internal Medicine or obesity super specialist)",
    ],
  },
];

let disconnect: () => Promise<void> = async () => {};

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set. Add it to .env.local first.");
  }
  const { prisma } = await import("../lib/prisma");
  disconnect = () => prisma.$disconnect();
  console.log((DRY_RUN ? "[dry run] " : "") + "Seeding " + rows.length + " CARE_PLAN rows...");

  for (const r of rows) {
    const existing = await prisma.subscriptionPlan.findFirst({
      where: { name: r.name, medicationType: CARE_PLAN },
    });
    const data = {
      name: r.name,
      description: r.description,
      price: r.price,
      durationDays: r.durationDays,
      displayOrder: r.displayOrder,
      isFeatured: r.isFeatured,
      features: r.features,
      medicationType: CARE_PLAN,
      isActive: true,
      allowMultiplePurchase: true,
      isRefundable: true,
      allowAutoRenew: false,
      isDefault: false,
      originalPrice: null,
    };

    if (existing) {
      console.log("  update  " + r.name + "  (Rs " + r.price + ", id " + existing.id + ")");
      if (!DRY_RUN) {
        await prisma.subscriptionPlan.update({ where: { id: existing.id }, data });
      }
    } else {
      console.log("  create  " + r.name + "  (Rs " + r.price + ")");
      if (!DRY_RUN) {
        await prisma.subscriptionPlan.create({ data });
      }
    }
  }
  console.log(DRY_RUN ? "Dry run finished. Nothing was written." : "Done.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await disconnect();
  });
