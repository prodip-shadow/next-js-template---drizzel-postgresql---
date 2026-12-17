import { runSeeders } from "./seeders/index.js";

runSeeders()
  .then(() => {
    console.log("Database seeding completed.");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Database seeding failed:", error);
    process.exit(1);
  });
