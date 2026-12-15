import { Diagram, DiagramDefs, LegendItem, LegendStrip, ZoomableDiagram } from "./diagram-shell";
import { DIAGRAM } from "./tokens";

type StageNode = {
	shipped: boolean;
	sublabel: string;
	tag: string;
	title: string;
};

const STAGES: StageNode[] = [
	{ tag: "SHIPPED", title: "Detection", sublabel: "record created", shipped: true },
	{ tag: "NOT BUILT", title: "Notification", sublabel: "in-app only", shipped: false },
	{ tag: "SHIPPED", title: "Analysis", sublabel: "find the why", shipped: true },
	{ tag: "LATER", title: "Resolution", sublabel: "issue resolved", shipped: false },
	{ tag: "LATER", title: "Retrospective", sublabel: "loop back", shipped: false },
];

const BOX_W = 144;
const BOX_H = 72;
const GAP = 32;
const MARGIN = 40;
const BOX_Y = 56;
const CY = BOX_Y + BOX_H / 2;
const VIEW_W = STAGES.length * BOX_W + (STAGES.length - 1) * GAP + 2 * MARGIN;
const VIEW_H = 216;

function boxX(i: number) {
	return MARGIN + i * (BOX_W + GAP);
}

const TITLE = "Flexera cost-anomaly lifecycle";
const DESC =
	"Five lifecycle stages — Detection, Notification, Analysis, Resolution, Retrospective — where only Detection and Analysis shipped in the MVP; a dashed path shows Retrospective feeding back into Detection for a future closed loop.";

function LifecycleDiagram({ slug }: { slug: string }) {
	const lastBoxCx = boxX(STAGES.length - 1) + BOX_W / 2;
	const firstBoxCx = boxX(0) + BOX_W / 2;
	const loopY = BOX_Y + BOX_H + 24;

	return (
		<Diagram desc={DESC} slug={slug} title={TITLE} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
			<DiagramDefs idPrefix={slug} />

			{STAGES.slice(0, -1).map((stage, i) => (
				<line
					key={`${stage.title}-edge`}
					markerEnd={`url(#${slug}-arrow)`}
					stroke={DIAGRAM.muted}
					strokeWidth="1"
					x1={boxX(i) + BOX_W}
					x2={boxX(i + 1) - 2}
					y1={CY}
					y2={CY}
				/>
			))}

			<path
				d={`M ${lastBoxCx} ${BOX_Y + BOX_H} V ${loopY - 8} Q ${lastBoxCx} ${loopY} ${lastBoxCx - 8} ${loopY} H ${firstBoxCx + 8} Q ${firstBoxCx} ${loopY} ${firstBoxCx} ${loopY - 8} V ${BOX_Y + BOX_H + 2}`}
				fill="none"
				markerEnd={`url(#${slug}-arrow)`}
				stroke={DIAGRAM.muted}
				strokeDasharray="4,3"
				strokeWidth="1"
			/>
			<rect fill={DIAGRAM.paper} height="14" width="88" x={(lastBoxCx + firstBoxCx) / 2 - 44} y={loopY + 8} />
			<text
				className="dd-mono"
				fill={DIAGRAM.soft}
				fontSize="8"
				letterSpacing="0.06em"
				textAnchor="middle"
				x={(lastBoxCx + firstBoxCx) / 2}
				y={loopY + 18}
			>
				FEEDS FORWARD
			</text>

			{STAGES.map((stage, i) => {
				const x = boxX(i);
				const tagW = stage.tag.length * 5.5 + 12;
				return (
					<g key={stage.title}>
						<rect
							fill={stage.shipped ? DIAGRAM.paper : `rgba(${DIAGRAM.inkRgb},0.02)`}
							height={BOX_H}
							rx="6"
							stroke={stage.shipped ? DIAGRAM.ink : `rgba(${DIAGRAM.inkRgb},0.3)`}
							strokeDasharray={stage.shipped ? undefined : "4,3"}
							strokeWidth="1"
							width={BOX_W}
							x={x}
							y={BOX_Y}
						/>
						<rect
							fill="transparent"
							height="12"
							rx="2"
							stroke={stage.shipped ? DIAGRAM.accent : DIAGRAM.soft}
							strokeDasharray={stage.shipped ? undefined : "2,2"}
							strokeWidth="0.8"
							width={tagW}
							x={x + 8}
							y={BOX_Y + 8}
						/>
						<text
							className="dd-mono"
							fill={stage.shipped ? DIAGRAM.accent : DIAGRAM.soft}
							fontSize="7"
							letterSpacing="0.06em"
							textAnchor="middle"
							x={x + 8 + tagW / 2}
							y={BOX_Y + 17}
						>
							{stage.tag}
						</text>
						<text
							className="dd-sans"
							fill={DIAGRAM.ink}
							fontSize="12"
							fontWeight="600"
							textAnchor="middle"
							x={x + BOX_W / 2}
							y={BOX_Y + 44}
						>
							{stage.title}
						</text>
						<text className="dd-mono" fill={DIAGRAM.muted} fontSize="8" textAnchor="middle" x={x + BOX_W / 2} y={BOX_Y + 60}>
							{stage.sublabel}
						</text>
					</g>
				);
			})}

			<LegendStrip width={VIEW_W} y={VIEW_H - 32}>
				<LegendItem
					label="Shipped this MVP"
					swatch={<rect fill={DIAGRAM.paper} height="14" rx="2" stroke={DIAGRAM.ink} width="14" />}
					x={40}
					y={VIEW_H - 20}
				/>
				<LegendItem
					label="Not built yet"
					swatch={
						<rect
							fill={`rgba(${DIAGRAM.inkRgb},0.02)`}
							height="14"
							rx="2"
							stroke={`rgba(${DIAGRAM.inkRgb},0.3)`}
							strokeDasharray="4,3"
							width="14"
						/>
					}
					x={220}
					y={VIEW_H - 20}
				/>
			</LegendStrip>
		</Diagram>
	);
}

const renderLifecycleDiagram = (slug: string) => <LifecycleDiagram slug={slug} />;

/**
 * Flexera's cost-anomaly lifecycle: five stages, only two of them shipped in the MVP.
 * Solid stroke = shipped this quarter; dashed stroke = not built yet. The dashed return
 * path from Retrospective back to Detection shows the loop is designed, not closed yet.
 *
 * Click (or Enter/Space) zooms the diagram into a larger overlay; click again, press Escape,
 * or click outside to close it.
 */
export function LifecycleFlow() {
	return <ZoomableDiagram baseSlug="flexera-lifecycle" render={renderLifecycleDiagram} title={TITLE} />;
}
