import { seedDemoUser } from "./demo-user.seeder.js";

/**
 * Register seeders here in execution order.
 * Each seeder should be idempotent so running `bun run db:seed` multiple times is safe.
 */
export const seeders = [
  {
    name: "demo-user",
    run: seedDemoUser,
  },
];

/**
 * Executes all registered seeders sequentially.
 */
export async function runSeeders() {
  for (const seeder of seeders) {
    console.log(`Running seeder: ${seeder.name}...`);
    await seeder.run();
  }
}
