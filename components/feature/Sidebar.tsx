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
      iconName: "user",
    },
    {
      href: "/settings/security",
      label: "Security",
      iconName: "shield",
    },
  ];

  return (
    <aside className="flex flex-col gap-10 lg:gap-16">
      <Link type="button" href="/" className="flex items-center gap-2 cursor-pointer">
        <Image src="/icons/angle-left.svg" alt="Back" width={24} height={24} />
        <span className="text-xl lg:text-2xl font-semibold text-white">Go Back</span>
      </Link>
      <nav className="flex flex-col gap-4 pl-4">
        {settingsLinks.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link key={link.href} href={link.href} className="flex items-center gap-3">
              {isActive && (
                <Image src="/icons/angle-right.svg" alt={link.label} width={20} height={20} />
              )}
              <Image
                src={`/icons/${link.iconName}-${isActive ? "orange" : "green"}.svg`}
                alt={link.label}
                width={20}
                height={20}
                className={cx(!isActive ? "ml-9" : "")}
              />
              <span
                className={cx(
                  "text-lg lg:text-xl font-semibold",
                  isActive ? "text-primary" : "text-highlight",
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
