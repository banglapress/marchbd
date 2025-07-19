// src/app/api/register/route.js

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const { name, email, password, role } = await req.json();

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return new Response(JSON.stringify({ error: "Email already in use" }), { status: 400 });
    }

    const hashed = await bcrypt.hash(password, 10);

await prisma.user.create({
  data: {
    name,
    email,
    password: hashed,
    role: (role || "REPORTER").toUpperCase(), // ✅ ensure enum value
  },
});

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Internal error" }), { status: 500 });
  }
}
