"use client";

import { usePathname } from "next/navigation";

export function HeaderWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const shouldHideHeader = pathname?.startsWith("/panel") || pathname?.startsWith("/admin");

    if (shouldHideHeader) {
        return null;
    }

    return <>{children}</>;
}
