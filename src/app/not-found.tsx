import type { Metadata } from "next";
import Link from "next/link";

import { mutedLink } from "@/components/link-style";
import { ThemeToggle } from "@/components/theme-toggle";

// Next adds its own noindex tag here. Setting robots explicitly replaces the layout's
// "index, follow" so the 404 page does not carry two conflicting robots tags.
export const metadata: Metadata = {
	robots: { index: false, follow: false },
};

export default function NotFound() {
	return (
		<>
			<header className="mb-16 flex h-12 items-center justify-end">
				<ThemeToggle />
			</header>
			<h1 className="font-paper text-[min(38vw,12rem)] leading-none font-semibold tracking-tight text-gray-900 dark:text-gray-100">
				404
			</h1>
			<p className="font-pixel mt-6 mb-4 text-gray-600 dark:text-gray-400">
				I’m sorry, that page is in another castle!
			</p>
			<Link href="/" className={`text-sm font-semibold ${mutedLink}`}>
				Back home
			</Link>
		</>
	);
}
