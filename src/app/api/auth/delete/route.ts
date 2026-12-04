import { NextResponse } from "next/server";
import { z } from "zod";

import { getSession, deleteSession } from "@/lib/session";
import { getUsers, saveUsers } from "@/lib/users";

const deleteSchema = z.object({
  confirmationText: z.string().refine(
    (value) => value === "Delete-Account",
    {
      message: 'Please type "Delete-Account" to confirm.',
    },
  ),
});

export async function POST(request: Request) {
  try {
    // Verify the current session
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          message: "You must be logged in to delete your account.",
        },
        { status: 401 },
      );
    }

    // Validate confirmation text
    const body: unknown = await request.json();
    const result = deleteSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: result.error.issues[0]?.message ?? "Invalid input.",
        },
        { status: 400 },
      );
    }

    const users = await getUsers();

    const user = users.find((item) => item.id === session.userId);

    if (!user) {
      await deleteSession();

      return NextResponse.json(
        {
          success: false,
          message: "Account not found.",
        },
        { status: 404 },
      );
    }

    // Permanently remove the user
    const updatedUsers = users.filter(
      (item) => item.id !== session.userId,
    );

    await saveUsers(updatedUsers);

    // Clear the session
    await deleteSession();

    return NextResponse.json({
      success: true,
      message: "Your account has been deleted successfully.",
    });
  } catch (error) {
    console.error("Account deletion error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 },
    );
  }
}