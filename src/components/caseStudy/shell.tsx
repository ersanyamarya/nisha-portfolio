import { Link } from "gatsby";
import type React from "react";
import Layout from "../../layouts/mainLayout";
import type { CaseStudySection } from "./on-this-page-nav";
import { OnThisPageNav } from "./on-this-page-nav";

export function CaseStudyShell({ sections, children }: { sections: CaseStudySection[]; children: React.ReactNode }) {
	return (
		<Layout>
			<Link className="text-muted-foreground hover:text-accent-foreground mb-4 inline-block text-sm font-semibold" to="/#work">
				← All work
			</Link>

			<div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[1fr_200px]">
				<div className="flex min-w-0 flex-col gap-16 md:gap-24">{children}</div>
				<OnThisPageNav sections={sections} />
			</div>
		</Layout>
	);
}
