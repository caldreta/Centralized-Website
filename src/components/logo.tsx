import Image from "next/image";

import { cn } from "@/lib/utils";

/** Official PharmaLink logo. */
export function Logo({ className }: { className?: string }) {
  return <Image src="/logo.png" alt="" width={256} height={256} aria-hidden="true" className={cn("object-contain", className)} />;
}
