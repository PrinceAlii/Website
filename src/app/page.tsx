import { ExperienceItem } from "@/components/experience-item";
import { mutedLink } from "@/components/link-style";
import { ThemeToggle } from "@/components/theme-toggle";
import { experiences } from "@/data/experiences";
import { profile } from "@/data/profile";

export default function Home() {
	return (
		<>
			<header className="mb-3 flex min-h-[48px] items-center justify-between gap-[8px]">
				<h1 className="profile-name font-paper text-[min(8vw,3rem)] leading-none tracking-tight">
					{profile.name}
				</h1>
				<ThemeToggle />
			</header>

			<section
				aria-label="Links"
				className="mb-[36px] flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold"
			>
				{profile.links.map((link) => (
					<a
						key={link.label}
						href={link.href}
						{...(link.newTab && { target: "_blank", rel: "noopener noreferrer" })}
						className={`link-target ${mutedLink}`}
					>
						{link.label}
					</a>
				))}
			</section>

			<section aria-labelledby="experience-heading">
				<h2
					id="experience-heading"
					className="mb-6 text-sm font-medium uppercase tracking-wider text-gray-500"
				>
					Experience
				</h2>
				<ul className="space-y-6">
					{experiences.map((experience) => (
						<ExperienceItem
							key={`${experience.company}-${experience.positions[0]?.startDate}`}
							experience={experience}
						/>
					))}
				</ul>
			</section>
		</>
	);
}
