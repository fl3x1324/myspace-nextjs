"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

export function SignInButton() {
  const { data: session, status } = useSession();
  if (status === "loading") return <p>Loading...</p>;
  if (!session) return (
    <button onClick={() => signIn()}>Sign in</button>
  );
  return (
    <Link href={`/dashboard`}>
      <Image
        src={session.user?.image ?? '/mememan.webp'}
        width={32}
        height={32}
        alt="Your Name"
      />
    </Link>
  );
}

export function SignOutButton() {
  return (
    <button onClick={() => signOut()}>Sign out</button>
  );
}
