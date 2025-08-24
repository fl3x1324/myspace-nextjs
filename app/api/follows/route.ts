import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await auth();
  if (!session) {
    return new Response("Unauthorized", { status: 401 });
  }
  const currentUserId = session?.user?.id!;
  const { targetUserId } = await req.json();
  return prisma.follows.create({
    data: {
      followerId: currentUserId,
      followingId: targetUserId
    }
  }).then(NextResponse.json);
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return new Response("Unauthorized", { status: 401 });
  }
  const currentUserId = session?.user?.id!;
  const targetUserId = req.nextUrl.searchParams.get('targetUserId')!;
  return prisma.follows.delete({
    where: {
      followerId_followingId: {
        followerId: currentUserId,
        followingId: targetUserId
      }
    }
  }).then(NextResponse.json);
}
