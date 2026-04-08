import { db } from "../../database/index";
import { users } from "../../database/schema";
import { eq, and } from "drizzle-orm";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  // Look for the user with this email AND password
  const user = await db
    .select()
    .from(users)
    .where(and(eq(users.email, body.email), eq(users.password, body.password)))
    .get(); // .get() returns the first result or undefined in SQLite

  if (!user) {
    throw createError({
      statusCode: 401,
      message: "Invalid email or password",
    });
  }

  setCookie(event, "auth_token", "true", {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 24,
    sameSite: "lax",
  });

  return {
    message: "Logged in successfully",
    user: { email: user.email },
  };
});
