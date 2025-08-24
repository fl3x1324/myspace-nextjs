import styles from "@/app/NavMenu.module.css";
import { auth } from "@/auth";
import Image from "next/image";
import Link from "next/link";
import { SignInButton, SignOutButton } from "./AuthButtons";

export default async function NavMenu() {
  const session = await auth();
  return (
    <nav className={styles.nav}>
      <Link href={'/'}>
        <Image
          src="/logo.svg" // Route of the image file
          width={216}
          height={30}
          alt="NextSpace Logo"
        />
      </Link>
      <ul className={styles.links}>
        <li>
          <Link href={'/about'}>About</Link>
        </li>
        <li>
          <Link href={'/blog'}>Blog</Link>
        </li>
        <li>
          <Link href={'/users'}>Users</Link>
        </li>
        <li>
          <SignInButton />
        </li>
        <li>
          {session && <SignOutButton />}
        </li>
      </ul>
    </nav>
  );
}
