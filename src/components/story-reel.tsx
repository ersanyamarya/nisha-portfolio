import type { IGatsbyImageData } from "gatsby-plugin-image";
import { GatsbyImage } from "gatsby-plugin-image";
import type React from "react";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { BeanIcon } from "./coffeeBean/bean-icon";

export type Story = {
	alt: string;
	caption: string;
	/** CSS `object-position` for the frame's image; defaults to centered. */
	focus?: string;
	id: string;
	image: IGatsbyImageData;
	tag: string;
};

type StoryReelProps = {
	/** Utility class pushing the progress bars and header clear of device chrome above them. */
	chromeOffset?: string;
	/** The handle shown in the reel's header row. */
	handle: string;
	stories: Story[];
};

/** How long each frame holds before the reel advances, in ms. */
const DWELL = 1600;

/** A progress segment is full once its frame has played, fills while its frame shows, and is empty before. */
function segmentFill(segment: number, index: number) {
	if (segment < index) {
		return "scale-x-100";
	}
	return segment === index
		? "motion-safe:animate-[story-fill_var(--dwell)_linear_forwards] motion-reduce:scale-x-100"
		: "scale-x-0";
}

/**
 * An Instagram-style story reel: a 9:16 card that plays through a set of photos with
 * segmented progress bars, pausing while you hover or focus it. Tap the left or right
 * of the card — or use the arrow keys — to step through by hand.
 */
export function StoryReel({ stories, handle, chromeOffset }: StoryReelProps) {
	const [index, setIndex] = useState(0);
	const [paused, setPaused] = useState(false);
	const count = stories.length;

	const go = useCallback((delta: number) => setIndex((i) => (i + delta + count) % count), [count]);

	// biome-ignore lint/correctness/useExhaustiveDependencies: `index` is a deliberate dependency; each new frame restarts the dwell timer.
	useEffect(() => {
		if (paused || count < 2) {
			return;
		}
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}
		const timer = setTimeout(() => go(1), DWELL);
		return () => clearTimeout(timer);
	}, [index, paused, count, go]);

	const pause = useCallback(() => setPaused(true), []);
	const resume = useCallback(() => setPaused(false), []);
	const previous = useCallback(() => go(-1), [go]);
	const next = useCallback(() => go(1), [go]);
	const stepWithArrowKeys = useCallback(
		(e: React.KeyboardEvent) => {
			if (e.key === "ArrowRight") {
				go(1);
			}
			if (e.key === "ArrowLeft") {
				go(-1);
			}
		},
		[go]
	);

	if (!count) {
		return null;
	}
	const current = stories[index];

	return (
		<div
			className="bg-default-950 absolute inset-0 overflow-hidden"
			onBlurCapture={resume}
			onFocusCapture={pause}
			onPointerEnter={pause}
			onPointerLeave={resume}
		>
			{stories.map((story, i) => (
				<div
					aria-hidden={i !== index}
					className={`absolute inset-0 transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0"}`}
					key={story.id}
				>
					<GatsbyImage
						alt={i === index ? story.alt : ""}
						className="h-full w-full"
						image={story.image}
						// Warm cinematic grade, per docs/Brand.md §5 — keeps a mixed set of photos
						// reading as one roll of film against the terracotta panel.
						imgStyle={{ filter: "saturate(0.88) sepia(0.16) contrast(1.04)", objectPosition: story.focus }}
						objectFit="cover"
					/>
				</div>
			))}

			<div aria-hidden="true" className="from-default-950/85 absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t to-transparent" />

			{/* Progress segments + header, held clear of any device chrome above them */}
			<div className={cn("absolute inset-x-0 top-0", chromeOffset)}>
				<div className="flex gap-1.5 px-3 pt-3">
					{stories.map((story, i) => (
						<span className="bg-default-50/30 h-[3px] flex-1 overflow-hidden rounded-full" key={story.id}>
							<span
								className={`bg-default-50 block h-full origin-left rounded-full ${segmentFill(i, index)}`}
								// Remounting on index change restarts the fill from zero.
								key={`${story.id}-${index}`}
								style={{ "--dwell": `${DWELL}ms`, animationPlayState: paused ? "paused" : "running" } as React.CSSProperties}
							/>
						</span>
					))}
				</div>

				<div className="flex items-center gap-2.5 px-4 pt-3">
					<span className="bg-default-950/50 ring-primary-400 flex size-8 items-center justify-center rounded-full p-1.5 ring-2 backdrop-blur-sm">
						<BeanIcon className="size-full" />
					</span>
					<span className="text-default-50 text-xs font-semibold tracking-wide">{handle}</span>
					{/* Solid, not diluted — this row sits directly on the photo (outside the
              bottom scrim), so a translucent value is only as safe as the pixels
              underneath it, which vary per photo. */}
					<span className="text-default-50 text-xs">{current.tag}</span>
				</div>
			</div>

			{/* Caption */}
			<p
				className="text-default-50 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 absolute inset-x-0 bottom-0 px-5 pb-11 font-serif text-lg leading-snug italic motion-safe:duration-500"
				key={current.id}
			>
				{current.caption}
			</p>

			{/* Tap zones — a third back, the rest forward, exactly like the real thing. */}
			<button
				className="focus-visible:ring-primary-400 absolute inset-y-0 left-0 w-1/3 cursor-pointer bg-transparent focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
				onClick={previous}
				onKeyDown={stepWithArrowKeys}
				type="button"
			>
				<span className="sr-only">Previous photo</span>
			</button>
			<button
				className="focus-visible:ring-primary-400 absolute inset-y-0 right-0 w-2/3 cursor-pointer bg-transparent focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
				onClick={next}
				onKeyDown={stepWithArrowKeys}
				type="button"
			>
				<span className="sr-only">Next photo</span>
			</button>
		</div>
	);
}
