import Link from "next/link";
import { metaData } from "../lib/config";

export function Navbar() {
  return (
    <nav className="w-full">
      <div className="mx-auto flex w-full max-w-[680px] flex-row items-center justify-between px-4 py-5">
        <Link href="/" className="font-display text-xl font-semibold text-ink">
          {metaData.title}
        </Link>
        <Link
          href="/productivity-os"
          className="font-display text-sm font-semibold text-ink underline decoration-coral decoration-2 underline-offset-4 hover:decoration-ink"
        >
          AI OS
        </Link>
      </div>
    </nav>
  );
}
