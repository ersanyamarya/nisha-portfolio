import type { IGatsbyImageData } from "gatsby-plugin-image";
import { GatsbyImage } from "gatsby-plugin-image";
import type React from "react";
import { useCallback, useEffect, useState } from "react";
import type { Tone } from "./tone";
import { TONE_SOLID, TONE_TEXT } from "./tone";

export function Eyebrow({ children }: { children: React.ReactNode }) {
	return <div className="text-accent-foreground mb-4 text-sm font-bold tracking-wide">{children}</div>;
}

/** The small all-caps sub-label used for things like "Skills applied", card item labels and callout eyebrows — smaller and plainer than `Eyebrow`. */
export function MicroLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
	return <div className={`text-muted-foreground text-[11px] font-extrabold tracking-widest ${className}`}>{children}</div>;
}

export function SectionHeading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
	return <h2 className={`mb-5 text-3xl font-extrabold tracking-[-0.01em] md:text-4xl ${className}`}>{children}</h2>;
}

/**
 * A case-study screenshot/diagram image with the same click-to-zoom behavior as the SVG
 * diagrams, plus a second zoom step for actually reading detail: hover shows a
 * magnifying-glass cursor; click (or Enter/Space) opens it enlarged in a scrollable overlay;
 * clicking the enlarged image zooms it to full resolution (scroll to pan around); click it
 * again, press Escape, or click outside the image to close.
 */
export function ZoomableImage({
	src,
	alt,
	image,
	className = "",
}: {
	src: string;
	alt: string;
	/** Optimized (lazy-loaded, blurred-placeholder) version to display inline; falls back to a plain `<img src>` when omitted. The zoom overlay always opens the full-quality `src`. */
	image?: IGatsbyImageData;
	className?: string;
}) {
	const [zoomed, setZoomed] = useState(false);
	const [fullSize, setFullSize] = useState(false);

	useEffect(() => {
		if (!zoomed) {
			return;
		}
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				setZoomed(false);
			}
		};
		document.addEventListener("keydown", onKeyDown);
		document.body.style.overflow = "hidden";
		return () => {
			document.removeEventListener("keydown", onKeyDown);
			document.body.style.overflow = "";
		};
	}, [zoomed]);

	const close = useCallback(() => {
		setZoomed(false);
		setFullSize(false);
	}, []);
	const openZoom = useCallback(() => setZoomed(true), []);
	const toggleFullSize = useCallback(() => setFullSize((f) => !f), []);
	const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			setZoomed(true);
		}
	}, []);

	return (
		<>
			{/* The click/keyboard handling lives on this wrapper, not on `GatsbyImage` itself: it swaps in
          its "main image" via direct DOM manipulation outside React's event system, so props like
          `onClick` passed to it never end up wired to a real listener. */}
			{/* biome-ignore lint/a11y/useSemanticElements: GatsbyImage renders <div> wrappers, which are not valid content for a <button>. */}
			<div
				aria-label={`Zoom into image: ${alt}`}
				className={`cursor-zoom-in ${className}`}
				onClick={openZoom}
				onKeyDown={handleKeyDown}
				role="button"
				tabIndex={0}
			>
				{image ? (
					<GatsbyImage alt={alt} className="block h-full w-full" image={image} />
				) : (
					// biome-ignore lint/correctness/useImageSize: `src` is any imported screenshot, so its size is unknown here; CSS sizes it to the column.
					<img alt={alt} className="block h-auto w-full" src={src} />
				)}
			</div>

			{zoomed ? (
				<div
					aria-label={alt}
					aria-modal="true"
					className="bg-default-950/80 fixed inset-0 z-50 flex flex-col overflow-auto p-6"
					role="dialog"
				>
					{/* The backdrop: a click anywhere outside the image closes the overlay. */}
					<button aria-label="Close image" className="fixed inset-0 cursor-default" onClick={close} type="button" />
					<div className="relative m-auto w-fit">
						<button
							aria-label={fullSize ? `Zoom out of image: ${alt}` : `Zoom into image: ${alt}`}
							className={fullSize ? "block cursor-zoom-out" : "block cursor-zoom-in"}
							onClick={toggleFullSize}
							type="button"
						>
							{/* biome-ignore lint/correctness/useImageSize: the full-quality `src` is any imported screenshot, so its size is unknown here. */}
							<img
								alt={alt}
								className={fullSize ? "max-w-none rounded-2xl" : "max-h-[85vh] max-w-[90vw] rounded-2xl object-contain"}
								src={src}
							/>
						</button>
					</div>
					<div className="bg-default-900/80 text-default-50 pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full px-4 py-1.5 text-xs font-medium">
						{fullSize ? "Click image to zoom out" : "Click image to zoom in"} · Esc to close
					</div>
				</div>
			) : null}
		</>
	);
}

/**
 * A screenshot/diagram with the shared corner/border/shadow treatment for case-study images.
 * `variant="hero"` is the large lead image (rounded, drop shadow); `variant="body"` (default) is
 * an in-section image (smaller radius, hairline ring). Deliberately doesn't set a width, height or
 * aspect ratio — every image keeps its own source shape. `className` adds spacing (e.g. `mb-6`).
 */
export function ImageFrame({
	src,
	alt,
	image,
	variant = "body",
	className = "",
}: {
	src: string;
	alt: string;
	image?: IGatsbyImageData;
	variant?: "hero" | "body";
	className?: string;
}) {
	if (variant === "hero") {
		return (
			<div className={`overflow-hidden rounded-3xl shadow-2xl ${className}`}>
				<ZoomableImage alt={alt} className="block h-auto w-full" image={image} src={src} />
			</div>
		);
	}

	return (
		<ZoomableImage
			alt={alt}
			className={`ring-border block h-auto w-full overflow-hidden rounded-2xl ring-1 ${className}`}
			image={image}
			src={src}
		/>
	);
}

export function StatChip({ eyebrow, value, label }: { eyebrow: string; value: string; label: string }) {
	return (
		<div className="border-border bg-muted min-w-60 flex-1 rounded-2xl border px-5 py-5">
			<div className="bg-primary-100 text-primary-800 dark:bg-primary-900/50 dark:text-primary-200 mb-2.5 inline-block rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider whitespace-nowrap">
				{eyebrow}
			</div>
			<div className="mb-1 text-3xl font-extrabold tracking-[-0.02em]">{value}</div>
			<div className="text-muted-foreground text-sm leading-snug">{label}</div>
		</div>
	);
}

export function DarkStat({ value, label, detail }: { value: string; label: string; detail: string }) {
	return (
		<div className="bg-default-900 dark:bg-default-800 rounded-2xl px-6 py-6">
			<div className="text-primary-300 mb-1.5 text-4xl font-extrabold tracking-[-0.02em]">{value}</div>
			<div className="text-default-50 mb-1.5 text-sm font-semibold">{label}</div>
			<p className="text-default-50 text-sm leading-snug opacity-60">{detail}</p>
		</div>
	);
}

export function InsightCallout({ children }: { children: React.ReactNode }) {
	return (
		<div className="border-primary-200 bg-primary-50 dark:border-primary-800 dark:bg-primary-950/40 rounded-2xl border px-6 py-5">
			<div className="mb-2.5 flex items-center gap-2">
				<svg aria-hidden="true" fill="none" height="15" viewBox="0 0 16 16" width="15">
					<path
						className="text-primary-800 dark:text-primary-300"
						d="M8 1v2M8 13v2M1 8h2M13 8h2M3.5 3.5l1.4 1.4M11.1 11.1l1.4 1.4M3.5 12.5l1.4-1.4M11.1 4.9l1.4-1.4"
						stroke="currentColor"
						strokeLinecap="round"
						strokeWidth="1.5"
					/>
					<circle className="text-primary-800 dark:text-primary-300" cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
				</svg>
				{/* -700 on this panel's bg-primary-50 cleared AA but missed AAA (5.70:1,
            needs 7:1); -800 clears it (8.13:1). Dark already clears AAA (7.88:1). */}
				<span className="text-primary-800 dark:text-primary-300 text-[11px] font-extrabold tracking-widest">INSIGHT</span>
			</div>
			<p className="text-muted-foreground text-base leading-relaxed">{children}</p>
		</div>
	);
}

export function FunnelBreakdown({
	eyebrow,
	from,
	to,
	dropLabel,
	dropSub,
	notes,
	className = "",
}: {
	eyebrow: string;
	from: { label: string; value: string; sub: string };
	to: { label: string; value: string; sub: string };
	dropLabel: string;
	dropSub: string;
	notes: React.ReactNode[];
	className?: string;
}) {
	return (
		<div className={`border-border rounded-3xl border px-6 py-8 md:px-10 ${className}`}>
			<MicroLabel className="mb-8">{eyebrow}</MicroLabel>
			<div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
				<div>
					<div className="mb-1 text-base font-bold">{from.label}</div>
					<div className="text-4xl font-extrabold tracking-[-0.02em]">{from.value}</div>
					<div className="text-muted-foreground text-sm">{from.sub}</div>
				</div>
				<div className="flex flex-1 flex-col items-center gap-1.5 px-4">
					{/* -600/-400 cleared AA but missed AAA (7:1); -700/-200 clear it (7.97:1 / 10.13:1). */}
					<span className="text-secondary-700 dark:text-secondary-200 text-sm font-bold">{dropLabel}</span>
					<svg
						aria-hidden="true"
						className="text-secondary-400 dark:text-secondary-600 w-full max-w-60"
						height="12"
						preserveAspectRatio="none"
						viewBox="0 0 200 12"
						width="100%"
					>
						<line stroke="currentColor" strokeDasharray="6,5" strokeWidth="2" x1="0" x2="188" y1="6" y2="6" />
						<polygon fill="currentColor" points="188,1 200,6 188,11" />
					</svg>
					<span className="text-muted-foreground text-xs">{dropSub}</span>
				</div>
				<div className="text-left md:text-right">
					<div className="mb-1 text-base font-bold">{to.label}</div>
					<div className="text-4xl font-extrabold tracking-[-0.02em]">{to.value}</div>
					<div className="text-muted-foreground text-sm">{to.sub}</div>
				</div>
			</div>
			<div className="border-border mt-8 flex flex-col gap-2 border-t pt-6 sm:flex-row sm:gap-8">
				{notes.map((note, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: a fixed list of rich-text notes that never reorders; a ReactNode has no identity to key on.
					<p className="text-muted-foreground text-sm" key={i}>
						{note}
					</p>
				))}
			</div>
		</div>
	);
}

export function QuoteBlock({ quote, attribution }: { quote: string; attribution?: string }) {
	return (
		<div className="bg-muted rounded-xl px-6 py-5">
			<p className="text-muted-foreground mb-2 text-base leading-relaxed font-medium italic">&ldquo;{quote}&rdquo;</p>
			{attribution ? <p className="text-muted-foreground text-sm font-semibold">— {attribution}</p> : null}
		</div>
	);
}

export function PillTag({ children, tone = "default" }: { children: React.ReactNode; tone?: Tone }) {
	return <span className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${TONE_SOLID[tone]}`}>{children}</span>;
}

export function Bullet({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex gap-4">
			<div className="bg-primary mt-2.5 size-1.5 flex-shrink-0 rounded-full" />
			<p className="text-muted-foreground text-base leading-relaxed">{children}</p>
		</div>
	);
}

export function ChallengeApproachOutcome({
	challenge,
	approach,
	outcome,
}: {
	challenge?: React.ReactNode;
	approach: React.ReactNode;
	outcome: React.ReactNode;
}) {
	const items = [
		challenge !== undefined && { label: "Challenge", body: challenge },
		{ label: "Approach", body: approach },
		{ label: "Outcome", body: outcome },
	].filter(Boolean) as { label: string; body: React.ReactNode }[];
	return (
		<div className={`grid grid-cols-1 gap-8 ${items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
			{items.map((item) => (
				<div key={item.label}>
					<MicroLabel className="mb-3.5">{item.label}</MicroLabel>
					<p className="text-muted-foreground text-base leading-relaxed">{item.body}</p>
				</div>
			))}
		</div>
	);
}

const CheckIcon = () => (
	<svg aria-hidden="true" fill="none" height="16" viewBox="0 0 16 16" width="16">
		<circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
		<path d="M5 8l2 2 4-4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
	</svg>
);

const CrossIcon = () => (
	<svg aria-hidden="true" fill="none" height="16" viewBox="0 0 16 16" width="16">
		<circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
		<path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
	</svg>
);

/** A labelled callout for user-test/feedback moments. `tone="success"` for positive feedback, `tone="secondary"` for negative. */
export function FeedbackCallout({
	tone,
	label,
	children,
}: {
	tone: "success" | "secondary";
	label: string;
	children: React.ReactNode;
}) {
	return (
		<div
			className={`rounded-2xl border px-6 py-6 ${
				tone === "success"
					? "border-success-200 bg-success-50 dark:border-success-800 dark:bg-success-950/40"
					: "border-secondary-200 bg-secondary-50 dark:border-secondary-800 dark:bg-secondary-950/40"
			}`}
		>
			<div className={`mb-4 flex items-center gap-2 text-xs font-bold tracking-wide ${TONE_TEXT[tone]}`}>
				{tone === "success" ? <CheckIcon /> : <CrossIcon />}
				{label}
			</div>
			{children}
		</div>
	);
}

/** One point in `ProsCons`: a bold lead-in (`title`) followed by its explanation (`body`). */
type ProsConsItem = { body: string; title: string };

function ProsConsPoint({ item }: { item: ProsConsItem }) {
	return (
		<p className="text-muted-foreground text-sm leading-relaxed">
			<strong>{item.title}</strong> {item.body}
		</p>
	);
}

export function ProsCons({ pros, cons }: { pros: ProsConsItem[]; cons: ProsConsItem[] }) {
	return (
		<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
			<FeedbackCallout label="PROS" tone="success">
				<div className="flex flex-col gap-3.5">
					{pros.map((item) => (
						<ProsConsPoint item={item} key={item.title} />
					))}
				</div>
			</FeedbackCallout>
			<FeedbackCallout label="CONS" tone="secondary">
				<div className="flex flex-col gap-3.5">
					{cons.map((item) => (
						<ProsConsPoint item={item} key={item.title} />
					))}
				</div>
			</FeedbackCallout>
		</div>
	);
}

export function FooterNav({
	prevLabel = "All work",
	nextLabel,
	nextTo,
}: {
	prevLabel?: string;
	nextLabel: string;
	nextTo: string;
}) {
	return (
		<section className="border-border bg-muted mt-16 border-t px-6 py-10 md:px-10">
			<div className="mx-auto flex max-w-5xl items-center justify-between">
				<a className="text-muted-foreground hover:text-foreground text-sm font-semibold" href="/#work">
					{prevLabel}
				</a>
				<a className="text-foreground hover:text-accent-foreground text-base font-bold" href={nextTo}>
					{nextLabel} →
				</a>
			</div>
		</section>
	);
}
