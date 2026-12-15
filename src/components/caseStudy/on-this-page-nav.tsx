import type React from "react";
import { useCallback, useEffect, useState } from "react";

export type CaseStudySection = {
	id: string;
	label: string;
};

const HEADER_OFFSET = 96;
const TRIGGER_BUFFER = 24;

export function OnThisPageNav({ sections }: { sections: CaseStudySection[] }) {
	const [activeId, setActiveId] = useState<string | undefined>(sections[0]?.id);

	useEffect(() => {
		let ticking = false;

		const updateActiveSection = () => {
			const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
			if (atBottom) {
				setActiveId(sections.at(-1)?.id);
				return;
			}
			const trigger = HEADER_OFFSET + TRIGGER_BUFFER;
			let currentId = sections[0]?.id;
			for (const s of sections) {
				const el = document.querySelector(`#${CSS.escape(s.id)}`);
				if (!el) {
					continue;
				}
				if (el.getBoundingClientRect().top <= trigger + 1) {
					currentId = s.id;
				} else {
					break;
				}
			}
			setActiveId(currentId);
		};

		const onScroll = () => {
			if (ticking) {
				return;
			}
			ticking = true;
			requestAnimationFrame(() => {
				updateActiveSection();
				ticking = false;
			});
		};

		window.addEventListener("scroll", onScroll, { passive: true });
		updateActiveSection();
		return () => window.removeEventListener("scroll", onScroll);
	}, [sections]);

	const scrollToSection = useCallback((id: string) => {
		const el = document.querySelector(`#${CSS.escape(id)}`);
		if (!el) {
			return;
		}
		const top = el.getBoundingClientRect().top + window.scrollY - (HEADER_OFFSET + TRIGGER_BUFFER);
		setActiveId(id);
		window.scrollTo({ top, behavior: "smooth" });
	}, []);

	return (
		<nav className="sticky hidden flex-col gap-1 lg:flex" style={{ top: `${HEADER_OFFSET}px` }}>
			{/* -400 alone (no dark: variant) only clears AA/AAA in dark mode (7.52:1)
          — in light mode it was 2.25:1, missing AA outright (needs 4.5:1).
          -600/-400 clears both (7.38:1 light / 7.52:1 dark). */}
			<div className="text-default-600 dark:text-default-400 mb-2 text-xs font-bold tracking-widest">ON THIS PAGE</div>
			{sections.map((s) => (
				<SectionLink active={activeId === s.id} key={s.id} onSelect={scrollToSection} section={s} />
			))}
		</nav>
	);
}

function SectionLink({
	section,
	active,
	onSelect,
}: {
	section: CaseStudySection;
	active: boolean;
	onSelect: (id: string) => void;
}) {
	const handleClick = useCallback(
		(e: React.MouseEvent) => {
			e.preventDefault();
			onSelect(section.id);
		},
		[onSelect, section.id]
	);
	return (
		<a
			className={`border-l-2 py-1.5 pl-3.5 text-sm transition-colors ${
				active
					? "border-primary text-foreground font-bold"
					: "text-default-600 hover:text-muted-foreground dark:text-default-400 border-transparent font-medium"
			}`}
			href={`#${section.id}`}
			onClick={handleClick}
		>
			{section.label}
		</a>
	);
}
