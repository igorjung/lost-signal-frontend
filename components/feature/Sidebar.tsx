"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import cx from "@/helpers/classnameCombination";

const Sidebar = () => {
  const pathname = usePathname();

  const settingsLinks = [
    {
      href: "/settings/profile",
      label: "Edit Profile",
      iconName: "edit",
    },
    {
      href: "/settings/security",
      label: "Security",
      iconName: "lock",
    },
  ];

  return (
    <aside className="flex flex-col gap-10 lg:gap-16 border-r border-highlight pr-16 lg:pr-32 pt-16">
      <nav className="flex flex-col gap-4 pl-4">
        {settingsLinks.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link key={link.href} href={link.href} className="group flex items-center gap-3">
              <Image
                src="/icons/chavron-right-highlight.svg"
                alt="Chavron Right"
                width={16}
                height={16}
                className="h-4 w-auto pr-2 invisible group-hover:visible group-focus:visible"
              />
              <Image
                src={`/icons/${link.iconName}-${isActive ? "highlight" : "white"}.svg`}
                alt={link.label}
                width={24}
                height={24}
              />
              <span
                className={cx(
                  "font-sans text-lg lg:text-xl font-semibold",
                  isActive ? "text-highlight" : "text-white",
                )}
              >
                {link.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
