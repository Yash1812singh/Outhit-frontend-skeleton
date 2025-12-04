'use client';

import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
const navItems = [
  'Features',
  'Solutions',
  'Pricing',
  'Integrations',
  'Resources',
  'Docs',
] as const;

/*  DIFFERENT CONTENT PER NAV ITEM */
const dropdownContent: Record<typeof navItems[number], React.ReactNode> = {
  Features: (
    <div className="grid grid-cols-3 gap-6">
      <div>Feature A</div>
      <div>Feature B</div>
      <div>Feature C</div>
    </div>
  ),
  Solutions: (
    <div className="grid grid-cols-2 gap-6">
      <div>Startup</div>
      <div>Enterprise</div>
    </div>
  ),
  Pricing: (
    <div className="grid grid-cols-3 gap-6">
      <div>Free</div>
      <div>Pro</div>
      <div>Enterprise</div>
    </div>
  ),
  Integrations: (
    <div className="grid grid-cols-4 gap-6">
      <div>Slack</div>
      <div>Zapier</div>
      <div>GitHub</div>
      <div>Stripe</div>
    </div>
  ),
  Resources: (
    <div className="grid grid-cols-2 gap-6">
      <div>Blog</div>
      <div>Case Studies</div>
    </div>
  ),
  Docs: (
    <div className="grid grid-cols-1 gap-6">
      <div>API Docs</div>
    </div>
  ),
};

export default function Navbar() {
  return (
    <header className="w-full">

      {/* ================= TOP BAR ================= */}
      <div className="w-full py-1 bg-white text-black text-sm">
        <div className="max-w-7.7xl mx-auto flex justify-end items-center gap-6 px-23 h-9">
          <button aria-label="Search">🔍</button>
          <Link href="#" className="hover:underline">Support</Link>
          <span>Sales: <strong>0008 000 501 996</strong></span>
        </div>
      </div>

      {/* ================= MAIN NAV ================= */}
      <div className="w-full bg-white py-6 px-14 relative">
        <div className="max-w-7.7xl mx-auto flex items-center justify-between px-10 h-16">

          {/* Left */}
          <div className="flex items-center text-black gap-40">
            <Link href="/">
              <Image
                src="/Outhit-logo1.png"
                alt="Logo"
                width={190}
                height={40}
              />
            </Link>

            {/* Nav Items */}
            <ul className="hidden md:flex items-center gap-12 text-base font-medium">
              {navItems.map((item) => (
                <li key={item} className="group">

                  {/* Trigger */}
                  <Link href="#" className="hover:underline">
                    {item}
                  </Link>

                  {/*  SAME SIZE DROPDOWN, DIFFERENT CONTENT */}
                                    <div
                    className="
                        absolute top-full left-1/2 -translate-x-1/2
                        hidden group-hover:block
                        bg-white border border-gray-200 rounded-lg shadow-lg
                        w-[1200px] max-w-[90vw]
                        z-50
                    "
                    >
                    <div className="px-6 py-6">
                        {dropdownContent[item]}
                    </div>
                    </div>


                </li>
              ))}
            </ul>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="border border-black text-black px-4 py-1.5 rounded-md hover:bg-[#f0f0f0]"
            >
              Log in
            </Link>

            <Link
              href="#"
              className="bg-orange-500 text-white px-4 py-1.5 rounded-md font-medium hover:bg-orange-600 transition"
            >
              Start Free Trial
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}
