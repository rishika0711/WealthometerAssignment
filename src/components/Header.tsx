import Image from "next/image";

export function Header() {
  return (
    <header className="relative z-10 flex items-center justify-between px-4 py-3 md:px-6">
      <span className="text-sm font-medium text-slate-400">
        Wealthometer v1.2
      </span>
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center">
        <Image
          src="/logo.png"
          alt="WealthUp"
          width={120}
          height={32}
          className="h-8 w-auto object-contain"
          priority
        />
      </div>
      <div className="h-6 w-24" aria-hidden />
    </header>
  );
}
