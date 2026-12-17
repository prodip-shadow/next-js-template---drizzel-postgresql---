import { eq } from "drizzle-orm";
import { db, schema } from "../drizzle.js";
import { createNotificationFactory, createUserFactory } from "../factories.js";

/**
 * Seeds the default demo user (`test@gmail.com` / `password`) if not present.
 */
export async function seedDemoUser() {
  const demoEmail = "test@gmail.com";

  const [existingUser] = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.email, demoEmail))
    .limit(1);

  if (existingUser) {
    console.log(
      `[demo-user] Skipped: user "${demoEmail}" already exists (id=${existingUser.id}).`
    );
    return;
  }

  const { user } = await createUserFactory({
    name: "Test User",
    email: demoEmail,
    password: "password",
  });

  await createNotificationFactory(user.id, {
    type: "system",
    title: "Welcome to template",
    message: "Your demo account has been seeded successfully.",
  });

  console.log(`[demo-user] Seeded user "${demoEmail}" (id=${user.id}).`);
}
