/*
export default defineEventHandler(async (event) => {
  const token = getCookie(event, "auth_token");

  if (!token) {
    throw createError({ statusCode: 401, message: "Unauthenticated" });
  }

  // In a real app, you would look up the user in the DB using the token
  // For now, we'll just return a mock user if the cookie exists
  return {
    user: {
      email: "user@example.com",
    },
  };
});
*/

import { db } from "../../database/index";
import { users } from "../../database/schema";
import { eq } from "drizzle-orm";

export default defineEventHandler(async (event) => {
  const userEmail = getCookie(event, "auth_token");

  if (!userEmail) {
    throw createError({ statusCode: 401, message: "Not logged in" });
  }

  const user = await db
    .select({
      id: users.id,
      email: users.email,
    })
    .from(users)
    .where(eq(users.email, userEmail))
    .get();

  if (!user) {
    deleteCookie(event, "auth_token");
    throw createError({ statusCode: 401, message: "User no longer exists" });
  }

  return { user };
});
