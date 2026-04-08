import { db } from "../../database/index";
import { users } from "../../database/schema";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  // Double check the database for existing user
  try {
    await db
      .insert(users)
      .values({
        email: body.email,
        password: body.password, // Note: In a real app, hash this first!
      })
      .run();

    return { message: "User registered successfully!" };
  } catch (e: any) {
    if (e.message.includes("UNIQUE")) {
      throw createError({
        statusCode: 409,
        message: "That email is already registered.",
      });
    }
    throw createError({ statusCode: 500, message: "Database error" });
  }
});
