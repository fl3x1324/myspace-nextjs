import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

interface UserInfo {
  name: string,
  age: string,
  bio: string,
  image: string,
}

export async function GET() {
  return prisma.user.findMany().then(NextResponse.json);
}

export async function PUT(req: Request) {
  const userInfoPayload: UserInfo = await req.json();
  const session = await auth();
  if (!session) {
    return new Response("Unauthorized", { status: 401 });
  }
  const userEmail = session.user?.email!;
  return prisma.user.update({
    where: {
      email: userEmail
    },
    data: {
      ...userInfoPayload,
      age: parseInt(userInfoPayload.age)
    }
  }).then(NextResponse.json);
}
