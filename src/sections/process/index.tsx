import { StaticImage } from "gatsby-plugin-image";
import type * as React from "react";
import { useCallback, useEffect, useState } from "react";
import { Reveal } from "../../components";

const STEPS = [
	{
		step: "01",
		brewTerm: "GRIND",
		title: "Research",
		caption:
			"Talk to the people who use it, and to the ones who have to build it. The constraints show up in that second conversation.",
	},
	{
		step: "02",
		brewTerm: "FILTER",
		title: "Define",
		caption: "Sort the findings into problems worth solving and problems worth ignoring. The second list is usually longer.",
	},
	{
		step: "03",
		brewTerm: "BLEND",
		title: "Explore",
		caption: "Prototype with AI in the loop, so a bad idea costs an afternoon instead of a sprint.",
	},
	{
		step: "04",
		brewTerm: "BREW",
		title: "Design",
		caption: "Design against tokens, and spec the states engineers ask about anyway. Empty, loading, error, name-too-long.",
	},
	{
		step: "05",
		brewTerm: "TASTE",
		title: "Validate",
		caption: "Put it in front of real users and watch what they actually do. Then fix the part I got wrong.",
	},
];

/** How long a step holds before the panel auto-advances, in ms. */
const STEP_DWELL = 5000;

/** Full-bleed gradient backdrop for a step's featured image, centered and unrotated, no shadow/frame. */
function ImageFrame({ children }: { children: React.ReactNode }) {
	return (
		<div className="from-primary-50 to-muted dark:from-primary-950/40 dark:to-muted flex h-full items-center justify-center overflow-hidden bg-gradient-to-br p-8 sm:p-12">
			{children}
		</div>
	);
}

function GrindImage() {
	return (
		<ImageFrame>
			<StaticImage
				alt="Interview questions probing MQTT broker configuration sharing and debugging workflows"
				height={651}
				layout="constrained"
				objectFit="contain"
				placeholder="blurred"
				src="../../images/process/grind.png"
				width={900}
			/>
		</ImageFrame>
	);
}

function FilterImage() {
	return (
		<ImageFrame>
			<div style={{ transform: "scale(1.25)", transformOrigin: "left center" }}>
				<StaticImage
					alt="Use case 1: cost allocation split across multiple rules and routed to destination teams"
					height={531}
					layout="constrained"
					objectFit="contain"
					placeholder="blurred"
					src="../../images/process/filter.png"
					width={900}
				/>
			</div>
		</ImageFrame>
	);
}

function BlendImage() {
	return (
		<ImageFrame>
			<div style={{ transform: "scale(1.25)", transformOrigin: "left center" }}>
				<StaticImage
					alt="Claude conversation adding validation logic to a Figma prototype, next to the resulting interactive form"
					height={482}
					layout="constrained"
					objectFit="contain"
					placeholder="blurred"
					src="../../images/process/blend.png"
					width={900}
				/>
			</div>
		</ImageFrame>
	);
}

function BrewImage() {
	return (
		<ImageFrame>
			<StaticImage
				alt="Figma file annotated for developer handoff, showing typography specs and generated CSS from design tokens"
				height={726}
				layout="constrained"
				objectFit="contain"
				placeholder="blurred"
				src="../../images/process/brew.png"
				width={900}
			/>
		</ImageFrame>
	);
}

function TasteImage() {
	return (
		<ImageFrame>
			<StaticImage
				alt="MVP evaluation framework mapping research questions to metrics, methods, and priority"
				height={510}
				layout="constrained"
				objectFit="contain"
				placeholder="blurred"
				src="../../images/process/taste.png"
				width={800}
			/>
		</ImageFrame>
	);
}

/** One image per step, in step order; each keeps its own literal `StaticImage` src. */
const STEP_IMAGES = [GrindImage, FilterImage, BlendImage, BrewImage, TasteImage];

function StepImage({ index }: { index: number }) {
	const Image = STEP_IMAGES[index] ?? TasteImage;
	return <Image />;
}

type Step = (typeof STEPS)[number];

type StepProps = {
	cycle: number;
	index: number;
	isActive: boolean;
	onSelect: (index: number) => void;
	step: Step;
};

/** Auto-progress underline: fills over STEP_DWELL, then hands off to the next step. Remounted by `cycle` so a manual click restarts it. */
function StepProgress({ cycle }: { cycle: number }) {
	return (
		<div className="bg-primary/20 mt-3 h-0.5 w-10 overflow-hidden rounded-full">
			<div
				className="bg-primary h-full w-full origin-left rounded-full motion-safe:animate-[story-fill_var(--dwell)_linear_forwards] motion-reduce:hidden"
				key={cycle}
				style={{ "--dwell": `${STEP_DWELL}ms` } as React.CSSProperties}
			/>
		</div>
	);
}

function StepLabel({ step, isActive }: { step: Step; isActive: boolean }) {
	return (
		<>
			<div
				className={`mb-1.5 text-xs font-semibold tracking-widest ${isActive ? "text-accent-foreground" : "text-muted-foreground"}`}
			>
				{step.step} · {step.brewTerm}
			</div>
			<div className={`text-lg font-medium ${isActive ? "text-foreground" : "text-muted-foreground"}`}>{step.title}</div>
		</>
	);
}

/** Mobile accordion row: each step's image sits directly under its own caption. */
function MobileStep({ step, index, isActive, cycle, onSelect }: StepProps) {
	const select = useCallback(() => onSelect(index), [onSelect, index]);
	return (
		<div className="border-border border-b last:border-none">
			<button
				aria-expanded={isActive}
				className={`block w-full cursor-pointer px-7 py-6 text-left transition-colors ${isActive ? "" : "hover:bg-muted/40"}`}
				onClick={select}
				type="button"
			>
				<StepLabel isActive={isActive} step={step} />
				{isActive ? <StepProgress cycle={cycle} /> : null}
			</button>
			{/* Grid-rows 0fr/1fr trick: animates from/to the panel's natural height without a hardcoded value. */}
			<div
				className={`grid transition-[grid-template-rows] duration-300 ease-out ${isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
			>
				<div aria-hidden={!isActive} className="overflow-hidden">
					<p className="text-muted-foreground px-7 pb-4 text-xs leading-relaxed">{step.caption}</p>
					<div className="h-64 overflow-hidden sm:h-80">
						<StepImage index={index} />
					</div>
				</div>
			</div>
		</div>
	);
}

/** Desktop/tablet tab: the caption expands under the active step's title. */
function DesktopStepTab({ step, index, isActive, cycle, onSelect }: StepProps) {
	const select = useCallback(() => onSelect(index), [onSelect, index]);
	return (
		<button
			aria-current={isActive ? "step" : undefined}
			className={`border-border block w-full cursor-pointer border-b px-7 py-6 text-left transition-colors last:border-none ${
				isActive ? "" : "hover:bg-muted/40"
			}`}
			onClick={select}
			type="button"
		>
			<StepLabel isActive={isActive} step={step} />
			{/* Grid-rows 0fr/1fr trick: animates from/to the description's natural height without a hardcoded value. */}
			<div
				className={`grid transition-[grid-template-rows] duration-300 ease-out ${isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
			>
				<div aria-hidden={!isActive} className="overflow-hidden">
					<p className="text-muted-foreground pt-1.5 text-xs leading-relaxed">{step.caption}</p>
				</div>
			</div>
			{isActive ? <StepProgress cycle={cycle} /> : null}
		</button>
	);
}

export default function ProcessSection() {
	const [active, setActive] = useState(0);
	// Bumped on every step change (manual or automatic) to remount the progress bar and restart its fill.
	const [cycle, setCycle] = useState(0);

	const selectStep = useCallback((i: number) => {
		setActive(i);
		setCycle((c) => c + 1);
	}, []);

	// biome-ignore lint/correctness/useExhaustiveDependencies: `cycle` is a deliberate dependency; every step change restarts the dwell timer.
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}
		const timer = setTimeout(() => {
			setActive((a) => (a + 1) % STEPS.length);
			setCycle((c) => c + 1);
		}, STEP_DWELL);
		return () => clearTimeout(timer);
	}, [cycle]);

	return (
		<section className="relative flex w-full flex-col gap-12" id="process">
			<Reveal className="mx-auto max-w-2xl text-center">
				<div className="text-accent-foreground mb-4 text-xs font-medium tracking-widest uppercase">The roasting process</div>
				<h2 className="mb-4 font-serif text-4xl font-medium tracking-[-0.01em] md:text-5xl">How I work.</h2>
				<p className="text-muted-foreground">
					Same five steps, same order, every time. Skipping one is how you end up redesigning the same screen twice.
				</p>
			</Reveal>

			<Reveal className="md:hidden">
				<div className="glass-panel overflow-hidden rounded-3xl">
					{STEPS.map((s, i) => (
						<MobileStep cycle={cycle} index={i} isActive={i === active} key={s.step} onSelect={selectStep} step={s} />
					))}
				</div>
			</Reveal>

			{/* Desktop/tablet: side-by-side tabs with a shared featured-image panel. */}
			<Reveal className="hidden md:block">
				<div className="glass-panel grid overflow-hidden rounded-3xl md:h-[620px] md:grid-cols-[300px_1fr]">
					<div className="border-border flex flex-col border-r">
						<div>
							{STEPS.map((s, i) => (
								<DesktopStepTab cycle={cycle} index={i} isActive={i === active} key={s.step} onSelect={selectStep} step={s} />
							))}
						</div>
					</div>

					{/* Right panel: single large featured image, no padding on the wrapper so it fills edge-to-edge at a fixed height across steps. */}
					<div className="h-full overflow-hidden">
						<div className="motion-safe:animate-in motion-safe:fade-in h-full w-full motion-safe:duration-700" key={active}>
							<StepImage index={active} />
						</div>
					</div>
				</div>
			</Reveal>
		</section>
	);
}
