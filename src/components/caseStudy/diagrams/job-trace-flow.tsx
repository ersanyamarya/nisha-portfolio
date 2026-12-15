import { useCallback } from "react";
import { Diagram, DiagramDefs, LegendItem, LegendStrip, ZoomableDiagram } from "./diagram-shell";
import { DIAGRAM } from "./tokens";

export type TraceNodeKind = "input" | "plain" | "focal" | "future";

export type TraceNode = {
	kind: TraceNodeKind;
	lines: string[];
};

const BOX_W = 176;
const BOX_H = 96;
const GAP = 24;
const MARGIN = 40;
const CY = MARGIN + BOX_H / 2;
const VIEW_W = 6 * BOX_W + 5 * GAP + 2 * MARGIN;
const VIEW_H = 192;

function boxX(i: number) {
	return MARGIN + i * (BOX_W + GAP);
}

function nodeFill(kind: TraceNodeKind) {
	switch (kind) {
		case "input":
			return `rgba(${DIAGRAM.inkRgb},0.05)`;
		case "focal":
			return DIAGRAM.accentTint;
		case "future":
			return `rgba(${DIAGRAM.inkRgb},0.02)`;
		default:
			return DIAGRAM.paper;
	}
}

function nodeStroke(kind: TraceNodeKind) {
	switch (kind) {
		case "input":
			return DIAGRAM.soft;
		case "focal":
			return DIAGRAM.accent;
		case "future":
			return `rgba(${DIAGRAM.inkRgb},0.3)`;
		default:
			return DIAGRAM.ink;
	}
}

/** A step's label, unique within one trace, so it keys the step's box and its outgoing edge. */
const nodeKey = (step: TraceNode) => step.lines.join(" ");

function TraceDiagram({ slug, title, desc, steps }: { slug: string; title: string; desc: string; steps: TraceNode[] }) {
	const idPrefix = slug;

	return (
		<Diagram desc={desc} slug={slug} title={title} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
			<DiagramDefs idPrefix={idPrefix} />

			{steps.slice(0, 5).map((step, i) => {
				const isFocalEdge = steps[i].kind === "focal" || steps[i + 1].kind === "focal";
				const x1 = boxX(i) + BOX_W;
				const x2 = boxX(i + 1);
				return (
					<line
						key={`${nodeKey(step)}-edge`}
						markerEnd={`url(#${idPrefix}-arrow${isFocalEdge ? "-accent" : ""})`}
						stroke={isFocalEdge ? DIAGRAM.accent : DIAGRAM.muted}
						strokeWidth={isFocalEdge ? 1.2 : 1}
						x1={x1}
						x2={x2 - 2}
						y1={CY}
						y2={CY}
					/>
				);
			})}

			{steps.map((step, i) => {
				const x = boxX(i);
				const dashed = step.kind === "future";
				return (
					<g key={nodeKey(step)}>
						<rect
							fill={nodeFill(step.kind)}
							height={BOX_H}
							rx="6"
							stroke={nodeStroke(step.kind)}
							strokeDasharray={dashed ? "4,3" : undefined}
							strokeWidth={step.kind === "focal" ? 1.2 : 1}
							width={BOX_W}
							x={x}
							y={MARGIN}
						/>
						<text
							className="dd-sans"
							fill={step.kind === "focal" ? DIAGRAM.accent : DIAGRAM.ink}
							fontSize="12"
							fontWeight={step.kind === "focal" ? 700 : 600}
							textAnchor="middle"
							x={x + BOX_W / 2}
							y={MARGIN + BOX_H / 2 - (step.lines.length > 1 ? 6 : 0)}
						>
							{step.lines.map((line, li) => (
								<tspan dy={li === 0 ? 0 : 16} key={line} x={x + BOX_W / 2}>
									{line}
								</tspan>
							))}
						</text>
					</g>
				);
			})}

			<LegendStrip width={VIEW_W} y={VIEW_H - 32}>
				<LegendItem
					label="Research finding"
					swatch={<rect fill={nodeFill("input")} height="14" rx="2" stroke={nodeStroke("input")} width="14" />}
					x={40}
					y={VIEW_H - 20}
				/>
				<LegendItem
					label="Need · decision · why"
					swatch={<rect fill={DIAGRAM.paper} height="14" rx="2" stroke={DIAGRAM.ink} width="14" />}
					x={220}
					y={VIEW_H - 20}
				/>
				<LegendItem
					label="Job → MVP decision"
					swatch={<rect fill={nodeFill("focal")} height="14" rx="2" stroke={nodeStroke("focal")} strokeWidth="1.2" width="14" />}
					x={400}
					y={VIEW_H - 20}
				/>
				<LegendItem
					label="Next / not yet"
					swatch={
						<rect fill={nodeFill("future")} height="14" rx="2" stroke={nodeStroke("future")} strokeDasharray="4,3" width="14" />
					}
					x={640}
					y={VIEW_H - 20}
				/>
			</LegendStrip>
		</Diagram>
	);
}

/**
 * A 6-step research → decision trace: what we found, the need it implied, the job that
 * followed, the decision the MVP made, why it fit, and what's next. One focal (accent) node —
 * the job itself — is the only coral in the diagram, per the "1-2 focal elements" rule.
 *
 * Click (or Enter/Space) zooms the diagram into a larger overlay; click again, press Escape,
 * or click outside to close it.
 */
export function JobTraceFlow({
	slug,
	title,
	desc,
	steps,
}: {
	slug: string;
	title: string;
	desc: string;
	steps: [TraceNode, TraceNode, TraceNode, TraceNode, TraceNode, TraceNode];
}) {
	const render = useCallback(
		(s: string) => <TraceDiagram desc={desc} slug={s} steps={steps} title={title} />,
		[desc, steps, title]
	);
	return <ZoomableDiagram baseSlug={slug} render={render} title={title} />;
}
