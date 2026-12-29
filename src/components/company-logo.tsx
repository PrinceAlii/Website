import Image from "next/image";

import type { LogoKind } from "@/data/experiences";

const employerWebsites: Partial<Record<LogoKind, string>> = {
	macquarie: "https://www.macquarie.com",
	abs: "https://www.abs.gov.au",
	commbank: "https://www.cba.com.au",
};

// Grayscale image logos. Every logo sets brightness explicitly, so the hover filter has the same
// functions as the resting filter and the color change animates both ways. On hover the logo shows
// its full color. Only filters change, so the box and its background stay the same.
const imageLogos = {
	commbank: { height: 32, className: "h-7 w-7 brightness-90 dark:brightness-100" },
	"service-nsw": { height: 32, className: "h-7 w-7 brightness-100" },
	mcdonalds: { height: 28, className: "h-7 w-auto brightness-75 dark:brightness-100" },
} as const;

function LogoMark({ kind }: { kind: LogoKind }) {
	if (kind === "abs" || kind === "macquarie") {
		// The artwork has a transparent background. Used as a mask, its fill is the color of the mark.
		// ABS turns navy or light blue on hover. Macquarie stays black in light mode and white in dark.
		const mask = `url(/logos/${kind}.svg) center / contain no-repeat`;
		const colors =
			kind === "macquarie"
				? "size-7 bg-black dark:bg-white"
				: "h-8 w-9 bg-gray-500 transition-colors duration-300 group-hover:bg-blue-900 dark:bg-gray-400 dark:group-hover:bg-blue-300";
		return (
			<span aria-hidden="true" className={`block ${colors}`} style={{ mask, WebkitMask: mask }} />
		);
	}

	const { height, className } = imageLogos[kind];
	return (
		<Image
			src={`/logos/${kind}.svg`}
			alt=""
			width={32}
			height={height}
			className={`${className} object-contain grayscale transition duration-300 hover:grayscale-0 hover:brightness-100 group-hover:grayscale-0 group-hover:brightness-100`}
		/>
	);
}

export function CompanyLogo({ kind, company }: { kind: LogoKind; company: string }) {
	const website = employerWebsites[kind];
	const mark = <LogoMark kind={kind} />;

	if (!website) {
		return mark;
	}

	return (
		<a
			aria-label={`Visit ${company} website`}
			className="group flex size-11 shrink-0 items-center justify-center"
			href={website}
			rel="noopener noreferrer"
			target="_blank"
		>
			{mark}
		</a>
	);
}
