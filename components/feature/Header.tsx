import Image from "next/image";
import Link from "next/link";

import { useAuth } from "@/context/AuthContext";

const Header = () => {
  const { signOut } = useAuth();

  return (
    <header className="w-full flex items-center justify-end p-6 lg:p-12">
      <nav className="flex items-center gap-4">
        <Link href="/settings/profile" className="hover:opacity-80 transition-opacity">
          <Image src="/icons/gear.svg" alt="Settings" width={24} height={24} />
        </Link>
        <button
          type="button"
          onClick={signOut}
          className="cursor-pointer hover:opacity-80 transition-opacity"
        >
          <Image src="/icons/arrow-right.svg" alt="Logout" width={24} height={24} />
        </button>
      </nav>
    </header>
  );
};

export default Header;
