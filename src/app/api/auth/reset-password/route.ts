import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";

const requestSchema = z.object({
  email: z.string().email(),
});

const confirmSchema = z.object({
  token: z.string().min(10),
  newPassword: z.string().min(8),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (body.token && body.newPassword) {
      const parsed = confirmSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: "Invalid token or password (min 8 chars)." },
          { status: 400 }
        );
      }

      const user = await prisma.user.findFirst({
        where: {
          resetToken: parsed.data.token,
          resetExpires: { gt: new Date() },
        },
      });

      if (!user) {
        return NextResponse.json(
          { error: "Reset token is invalid or expired." },
          { status: 400 }
        );
      }

      const passwordHash = await hashPassword(parsed.data.newPassword);
      await prisma.user.update({
        where: { id: user.id },
        data: {
          passwordHash,
          resetToken: null,
          resetExpires: null,
        },
      });

      return NextResponse.json({
        message: "Password updated successfully. You can now sign in.",
      });
    }

    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Valid email is required." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email.toLowerCase().trim() },
    });

    if (user) {
      const token = crypto.randomBytes(24).toString("hex");
      await prisma.user.update({
        where: { id: user.id },
        data: {
          resetToken: token,
          resetExpires: new Date(Date.now() + 1000 * 60 * 30),
        },
      });
    }

    return NextResponse.json({
      message:
        "If an account exists for that email, password reset instructions have been prepared. Contact support at nandanbandal123@gmail.com if SMTP is not yet configured.",
    });
  } catch (err) {
    console.error("Reset password error:", err);
    return NextResponse.json(
      { error: "Unable to process password reset." },
      { status: 500 }
    );
  }
}
