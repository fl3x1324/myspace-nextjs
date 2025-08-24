import prisma from "@/lib/prisma";
import { Metadata } from "next";
import Image from "next/image";

interface Props {
  params: Promise<{
    userId: string,
  }>,
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { userId } = await params;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  return { title: `User profile of ${user?.name}` };
}

export default async function UserInfo({ params }: Props) {
  const { userId } = await params;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  return (
    <div>
      <Image
        src={user?.image ?? '/mememan.webp'}
        alt="User Image"
        width={240}
        height={240}
      />
      <h1>{user?.name}</h1>
      <p>{user?.bio ?? 'No bio provided'}</p>
    </div>
  );
}
