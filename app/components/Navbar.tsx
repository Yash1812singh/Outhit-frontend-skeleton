'use client';

import Link from 'next/link';
import Image from 'next/image';
import React, { useState } from 'react';

/* ------------------------------------------
   SEARCH TOGGLE (New Component)
------------------------------------------- */
function SearchToggle() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-2 relative">

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search on Outhit…"
        className={`
          transition-all duration-300 
          border border-gray-300 rounded-md px-3 py-1 text-sm
          absolute right-8
          ${open ? "w-100 opacity-100" : "w-0 opacity-0 pointer-events-none"}
          rounded-xl
          focus:border-orange-500 focus:ring-0 focus:outline-none
        `}
      />

      {/* Search Icon Button */}
      <button 
        className="w-5 h-5 group"
        onClick={() => setOpen(!open)}
      >
        <Image
          src="/icons/search.png"
          alt="Search"
          width={20}
          height={20}
          className="
            transition
      group-hover:[filter:brightness(0) saturate(100%) invert(63%) sepia(89%) saturate(748%) hue-rotate(359deg)]
    "
        />
      </button>

    </div>
  );
}

/* ------------------------------------------
   NAV-ITEMS SETUP
------------------------------------------- */

const navItems = [
  'Features',
  'Solutions',
  'Pricing',
  'Integrations',
  'Resources',
  'Docs',
] as const;

type NavItem = typeof navItems[number];

/* ------------------------------------------
   DROPDOWN CONTENT COMPONENTS
------------------------------------------- */

function CloudflareMegaMenu() {
  return (
    <div className="grid grid-cols-[1fr_280px] gap-10 text-sm text-black h-full">

      {/* LEFT AREA */}
      <div className="space-y-8">

        {/* PRODUCTS */}
        <div>
          <p className="text-xs font-semibold tracking-wide text-orange-600 mb-4">
            PRODUCTS
          </p>

          <div className="grid grid-cols-4 gap-8">
            <MenuCol title="Workspace security" items={[
              'Zero trust network access',
              'Secure web gateway',
              'Email security',
              'Cloud access security broker',
            ]} />

            <MenuCol title="Application security" items={[
              'L7 DDoS protection',
              'Web application firewall',
              'API security',
              'Bot management',
            ]} />

            <MenuCol title="Application performance" items={[
              'CDN',
              'DNS',
              'Smart routing',
              'Load balancing',
            ]} />

            <MenuCol title="Networking & SASE" items={[
              'L3/L4 DDoS protection',
              'NaaS / SD-WAN',
              'Firewall-as-a-Service',
              'Network Interconnect',
            ]} />
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* PLANS */}
        <div>
          <p className="text-xs font-semibold tracking-wide text-orange-600 mb-4">
            PLANS & PRICING
          </p>

          <div className="grid grid-cols-4 gap-6">
            <PlanItem icon="🏢" text="Enterprise plans" />
            <PlanItem icon="🏪" text="Small business plans" />
            <PlanItem icon="👤" text="Individual plans" />
            <PlanItem icon="🔍" text="Compare plans" />
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* GLOBAL SERVICES */}
        <div>
          <p className="text-xs font-semibold tracking-wide text-orange-600 mb-4">
            GLOBAL SERVICES
          </p>

          <div className="grid grid-cols-4 gap-8">
            <ServiceItem title="Support & success bundles" subtitle="Optimized experience" />
            <ServiceItem title="Professional services" subtitle="Expert-led setup" />
            <ServiceItem title="Technical account management" subtitle="Focused guidance" />
            <ServiceItem title="Security operations service" subtitle="Monitoring & response" />
          </div>
        </div>
      </div>

      {/* RIGHT SIDEBAR WITH BUTTON STICKED AT BOTTOM */}
      <div className="border-l border-gray-200 pl-6 flex flex-col h-full">
        
        <SideItem title="Domain registration" subtitle="Buy and manage domains" />
        <SideItem title="1.1.1.1" subtitle="Free DNS resolver" />

        <div>
          <p className="font-semibold mb-2">Resources</p>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li>Product guides</li>
            <li>Reference architectures</li>
            <li>Analyst reports</li>
            <li>Product demos and tours</li>
          </ul>
        </div>

        <div className="mt-auto">
          <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md font-medium">
            Help me choose
          </button>
        </div>
      </div>

    </div>
  );
}

/* ------------------------------------------
   SMALL COMPONENTS
------------------------------------------- */

function MenuCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="font-semibold mb-2">{title}</p>
      <ul className="space-y-2 text-gray-700">
        {items.map(it => <li key={it}>{it}</li>)}
      </ul>
    </div>
  );
}

function PlanItem({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-center gap-3 cursor-pointer">
      <span className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center">
        {icon}
      </span>
      <span>{text}</span>
    </div>
  );
}

function ServiceItem({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <p className="font-medium">{title}</p>
      <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
    </div>
  );
}

function SideItem({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <p className="font-semibold mb-1">{title}</p>
      <p className="text-gray-600 text-sm">{subtitle}</p>
    </div>
  );
}

/* ------------------------------------------
   MAIN NAVBAR
------------------------------------------- */

export default function Navbar() {
  const [activeItem, setActiveItem] = useState<NavItem | null>(null);

  return (
    <header className="w-full">

      {/* TOP BAR */}
      <div className="w-full py-1 bg-white text-black text-sm">
        <div className="max-w-7.7xl mx-auto flex justify-end items-center gap-6 px-23 h-9">

          <SearchToggle />

          <Link href="#">Support</Link>
          <span>Sales: 0008 000 501 996</span>
        </div>
      </div>

      {/* MAIN NAV */}
      <div className="w-full bg-white py-6 px-14 relative">
        <div className="max-w-7.5xl mx-auto flex items-center justify-between px-10 h-16">

          {/* LEFT NAV */}
          <div 
            className="flex items-center gap-30 relative"
            onMouseLeave={() => setActiveItem(null)}
          >
            {/* Logo lowered properly */}
            <Image 
              src="/Outhit-logo1.png" 
              alt="Logo" 
              width={170} 
              height={30} 
              className="relative top-2"
            />

            <ul className="hidden md:flex items-center gap-20 text-base font-medium relative top-2">
              {navItems.map(item => (
                <li key={item} onMouseEnter={() => setActiveItem(item)}>
                  <span
                    className={`
                      cursor-pointer pb-6 transition-colors 
                      ${activeItem === item ? "text-orange-600" : "text-black"}
                    `}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* DROPDOWN */}
            {activeItem && (
              <div
                className="
                  absolute top-full left-[80%] -translate-x-1/2
                  bg-white border border-gray-200 rounded-lg shadow-lg
                  w-[1200px] max-w-[90vw]
                  z-50
                "
              >
                <div className="px-10 py-6">
                  <CloudflareMegaMenu />
                </div>
              </div>
            )}
          </div>

          {/* RIGHT NAV */}
          <div className="flex items-center gap-4 relative top-2">
            <Link 
              href="#" 
              className="border border-black text-black px-4 py-1.5 rounded-md hover:bg-gray-100 font-medium"
            >
              Log in
            </Link>

            <Link
              href="#"
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1.5 rounded-md font-medium"
            >
              Start Free Trial
            </Link>
          </div>

        </div>
      </div>

    </header>
  );
}
