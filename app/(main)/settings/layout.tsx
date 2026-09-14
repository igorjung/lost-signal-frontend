import Sidebar from "@/components/feature/Sidebar";

export default function SettingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col md:flex-row w-full p-6 sm:py-12">
      <Sidebar />
      <section className="mx-auto flex w-full max-w-300 flex-col items-center justify-start text-center py-18 sm:py-30">
        {children}
      </section>
    </div>
  );
}
