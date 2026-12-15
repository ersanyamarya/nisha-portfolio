import type React from "react";
import { useCallback, useEffect, useState } from "react";
import { DIAGRAM } from "./tokens";

export function DiagramDefs({ idPrefix }: { idPrefix: string }) {
	return (
		<defs>
			<marker id={`${idPrefix}-arrow`} markerHeight="6" markerWidth="8" orient="auto" refX="7" refY="3">
				<polygon fill={DIAGRAM.muted} points="0 0, 8 3, 0 6" />
			</marker>
			<marker id={`${idPrefix}-arrow-accent`} markerHeight="6" markerWidth="8" orient="auto" refX="7" refY="3">
				<polygon fill={DIAGRAM.accent} points="0 0, 8 3, 0 6" />
			</marker>
		</defs>
	);
}

export function Diagram({
	slug,
	title,
	desc,
	viewBox,
	children,
	className = "block h-auto w-full",
}: {
	slug: string;
	title: string;
	desc: string;
	viewBox: string;
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<svg aria-labelledby={`${slug}-title ${slug}-desc`} className={className} id={slug} role="img" viewBox={viewBox}>
			<title id={`${slug}-title`}>{title}</title>
			<desc id={`${slug}-desc`}>{desc}</desc>
			{/*
        The site's global reset (`* { font-family: var(--font-sans) }` in layout.css) beats a plain
        `font-family` presentation attribute on every <text> node — presentation attributes sit at the
        lowest cascade priority. An ID-scoped rule outranks that universal selector, so it's the only
        reliable way to give these diagrams their own Geist/Geist Mono type ramp.
      */}
			<style>{`
        #${slug} .dd-sans { font-family: ${DIAGRAM.fontSans}; }
        #${slug} .dd-mono { font-family: ${DIAGRAM.fontMono}; }
      `}</style>
			<rect fill={DIAGRAM.paper} height="100%" width="100%" />
			{children}
		</svg>
	);
}

export function LegendItem({ x, y, swatch, label }: { x: number; y: number; swatch: React.ReactNode; label: string }) {
	return (
		<g transform={`translate(${x},${y})`}>
			{swatch}
			<text className="dd-mono" fill={DIAGRAM.muted} fontSize="8" x="20" y="9">
				{label}
			</text>
		</g>
	);
}

export function LegendStrip({ y, width, children }: { y: number; width: number; children: React.ReactNode }) {
	return (
		<g>
			<line stroke={DIAGRAM.rule} strokeWidth="0.8" x1={24} x2={width - 24} y1={y - 12} y2={y - 12} />
			{children}
		</g>
	);
}

/**
 * Wraps a diagram render function with the same two-step zoom as `ZoomableImage`: hover shows
 * a magnifying-glass cursor; click (or Enter/Space) opens it enlarged in a scrollable overlay;
 * clicking the enlarged diagram zooms it further (scroll to pan around); click it again, press
 * Escape, or click outside the diagram to close. `render` is called once per slug so the inline
 * and zoomed copies get distinct SVG ids and don't collide in the DOM.
 */
export function ZoomableDiagram({
	baseSlug,
	title,
	render,
}: {
	baseSlug: string;
	title: string;
	render: (slug: string) => React.ReactNode;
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

	const open = useCallback(() => setZoomed(true), []);
	const close = useCallback(() => {
		setZoomed(false);
		setFullSize(false);
	}, []);
	const toggleFullSize = useCallback(() => setFullSize((f) => !f), []);

	return (
		<>
			<button
				aria-label={`Zoom into diagram: ${title}`}
				className="block w-full cursor-zoom-in text-left"
				onClick={open}
				type="button"
			>
				{render(baseSlug)}
			</button>

			{zoomed ? (
				<div
					aria-label={title}
					aria-modal="true"
					className="bg-default-950/80 fixed inset-0 z-50 flex flex-col overflow-auto p-6"
					role="dialog"
				>
					{/* The backdrop: a click anywhere outside the diagram closes the overlay. */}
					<button aria-label="Close diagram" className="fixed inset-0 cursor-default" onClick={close} type="button" />
					<div className="relative m-auto w-fit">
						<button
							aria-label={fullSize ? `Zoom out of diagram: ${title}` : `Zoom into diagram: ${title}`}
							className={fullSize ? "block w-[1800px] max-w-none cursor-zoom-out" : "block w-[min(90vw,1024px)] cursor-zoom-in"}
							onClick={toggleFullSize}
							type="button"
						>
							{render(`${baseSlug}-zoomed`)}
						</button>
					</div>
					<div className="bg-default-900/80 text-default-50 pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full px-4 py-1.5 text-xs font-medium">
						{fullSize ? "Click diagram to zoom out" : "Click diagram to zoom in"} · Esc to close
					</div>
				</div>
			) : null}
		</>
	);
}
