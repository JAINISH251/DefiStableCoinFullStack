"use client";


import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

const Header = () => {
  return (
    <header className="sticky lg:static top-0 z-20 flex items-center justify-between w-full px-4 py-3 bg-base-100 shadow-md">
      {/* Left Side: Logo & Title */}
      <div className="flex items-center gap-2 ml-4">
        <div className="flex relative w-8 h-8">
          {/* Replace /logo.png with your actual logo path if you have one */}
          {/* <Image alt="tsender logo" className="cursor-pointer" fill src="/logo.png" /> */}
        </div>
        <div className="flex flex-col">
          <span className="font-bold leading-tight text-xl text-red">tsender</span>
          <span className="text-xs">Blockchain App</span>
        </div>
      </div>

      {/* Right Side: GitHub & Connect Button */}
      <div className="flex items-center gap-4 mr-4">
        <a
          href="https://github.com/jainish251/your-repo"
          target="_blank"
          rel="noreferrer"
          className="hover:text-primary transition-colors"
          aria-label="GitHub Repository"
        >
          <FaGithub className="w-6 h-6" />
        </a>

        <p>hello</p>
        <ConnectButton
          accountStatus="address"
          showBalance={true}
        />
      </div>
    </header>
  );
};

export default Header;