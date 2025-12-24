import React from 'react';
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  return (
    <header>
        <nav>
            <Link href="/" className="logo" >
                <Image src="/icons/logo.png" alt="logo" width={24} height={24} />
                <p>RTEÜ Etkinlikler</p>
            </Link>
            <ul>
                <Link href="/"> Anasayfa </Link>
                <Link href="/"> Etkinlikler </Link>
                <Link href="/"> Etkinlik Oluştur </Link>
            </ul>
        </nav>
    </header>
  );
};

export default Navbar;