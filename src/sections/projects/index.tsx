import { Link } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";

import { Reveal, TiltCard } from "../../components";
import { TONE_SOLID, TONE_TEXT } from "../../components/caseStudy";
import { caseStudies } from "../../data/case-studies";

const projects = Object.values(caseStudies);

const numberOfCaseStudies = projects.length;
const isOddNumberOfCaseStudies = numberOfCaseStudies % 2 !== 0;

const CARD_IMAGE_CLASS = "h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]";

/** StaticImage needs a literal src per call site, so each case study gets its own branch. */
function CaseStudyImage({ link }: { link: string }) {
	switch (link) {
		case "/case-studies/flexera":
			return (
				<StaticImage
					alt=""
					aspectRatio={16 / 10}
					className={CARD_IMAGE_CLASS}
					layout="fullWidth"
					loading="lazy"
					objectFit="cover"
					src="../../images/case-studies/flexera/flexera_overview.png"
				/>
			);
		case "/case-studies/spektrum":
			return (
				<StaticImage
					alt=""
					aspectRatio={16 / 10}
					className={CARD_IMAGE_CLASS}
					layout="fullWidth"
					loading="lazy"
					objectFit="cover"
					src="../../images/case-studies/spektrum/spektrum_card.jpg"
				/>
			);
		case "/case-studies/visionarai":
			return (
				<StaticImage
					alt=""
					aspectRatio={16 / 10}
					className={CARD_IMAGE_CLASS}
					layout="fullWidth"
					loading="lazy"
					objectFit="cover"
					src="../../images/case-studies/visionarai/overview.png"
				/>
			);
		default:
			return null;
	}
}

export default function ProjectsSection() {
	return (
		<section className="flex w-full flex-col gap-12" id="work">
			<Reveal>
				<div className="text-accent-foreground mb-4 text-xs font-medium tracking-widest uppercase">Selective brews</div>
				<h2 className="mb-4 font-serif text-4xl font-medium tracking-[-0.01em] md:text-5xl">Case studies.</h2>
				<p className="text-muted-foreground">Not everything I&rsquo;ve shipped. Just the ones with a problem worth explaining.</p>
			</Reveal>

			<div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
				{projects.map((project, i) => (
					<Reveal delay={(i % 2) * 0.1} key={project.link}>
						<Link className="group block h-full" to={project.link}>
							<TiltCard className="glass-panel flex h-full flex-col overflow-hidden rounded-3xl">
								<div className="relative aspect-[16/10] overflow-hidden">
									<CaseStudyImage link={project.link} />
									<span
										className={`absolute top-4 left-4 rounded-full px-3 py-1.5 text-xs font-bold tracking-wide ${TONE_SOLID[project.tone]}`}
									>
										{project.name}
									</span>
								</div>

								<div className="flex flex-1 flex-col p-7 md:p-8">
									<div className="text-muted-foreground mb-2 text-xs font-medium tracking-widest">
										{project.domain} · {project.platformType} · {project.caseStudyType}
									</div>
									{/* -700/-300, not bare `text-primary` (see logo.tsx/hero for why):
                      this is hover-state foreground text, and the bare token alone
                      fails AA on the light page background (2.12:1, needs 3:1). */}
									<h3 className="group-hover:text-primary-700 dark:group-hover:text-primary-300 mb-4 font-serif text-2xl leading-snug font-medium transition-colors">
										{project.title}
									</h3>

									<div className="mb-6 flex flex-wrap gap-2">
										{project.tags.map((tag) => (
											<span
												className="border-border text-muted-foreground rounded-full border px-3 py-1.5 text-xs font-medium"
												key={tag}
											>
												{tag}
											</span>
										))}
									</div>

									<div className="border-border mt-auto flex items-center justify-between gap-4 border-t pt-5">
										<div className="flex items-baseline gap-2">
											<span className={`font-serif text-2xl font-medium ${TONE_TEXT[project.tone]}`}>{project.statValue}</span>
											<span className="text-muted-foreground text-xs">{project.statLabel}</span>
										</div>
										<span className="border-border text-foreground group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground flex size-10 shrink-0 items-center justify-center rounded-full border transition-all">
											<span aria-hidden="true" className="-rotate-45 text-lg">
												→
											</span>
											<span className="sr-only">View case study</span>
										</span>
									</div>
								</div>
							</TiltCard>
						</Link>
					</Reveal>
				))}
				{isOddNumberOfCaseStudies && (
					<Reveal delay={0.1}>
						<div className="border-border flex h-full min-h-[320px] flex-col items-center justify-center rounded-3xl border-2 border-dashed p-10 text-center">
							<span aria-hidden="true" className="relative mb-6 flex size-16 items-center justify-center">
								<span className="border-border absolute inset-0 rounded-full border-4" />
								<span className="border-primary absolute inset-0 animate-spin rounded-full border-4 border-t-transparent motion-reduce:animate-none" />
								<span className="text-xl">☕</span>
							</span>
							<h3 className="mb-2 font-serif text-2xl font-medium">Still roasting…</h3>
							<p className="text-muted-foreground max-w-sm text-sm">
								One more is being written up. A messy workflow, taken apart and put back together. It lands here once it&rsquo;s
								honest about what went wrong.
							</p>
						</div>
					</Reveal>
				)}
			</div>
		</section>
	);
}
