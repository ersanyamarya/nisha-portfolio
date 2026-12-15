import { MailIcon } from "lucide-react";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Reveal, SpotlightCard } from "../../components";
import Contact from "../contact";

export default function CtaSection() {
	const [showContact, setShowContact] = useState(false);
	const openContact = useCallback(() => setShowContact(true), []);
	const closeContact = useCallback(() => setShowContact(false), []);

	return (
		<section id="contact">
			<Contact onClose={closeContact} open={showContact} />

			<Reveal>
				<SpotlightCard className="glass-panel rounded-3xl px-6 py-16 text-center md:px-16 md:py-20" radius={420}>
					{/* A thin terracotta crema line across the top edge. */}
					<div
						aria-hidden="true"
						className="via-primary absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent to-transparent"
					/>

					<div className="text-accent-foreground mb-4 text-xs font-medium tracking-widest uppercase">Next round</div>
					<h2 className="mx-auto mb-6 max-w-2xl font-serif text-4xl font-medium tracking-[-0.01em] md:text-5xl">
						Tell me what you&rsquo;re stuck on.
					</h2>
					<p className="text-muted-foreground mx-auto mb-10 max-w-xl text-lg">
						Open to product or UX designer roles in Berlin or remote across Germany and Europe. A complex problem to untangle, or
						just coffee and design talk. Either is a good reason to write.
					</p>

					<div className="flex flex-wrap justify-center gap-4">
						<Button onClick={openContact} size="lg">
							Send me a note
						</Button>
						<Button asChild size="lg" variant="outline">
							<a href="mailto:kumari.nisha.de@gmail.com">
								<MailIcon size={16} strokeWidth={1.5} />
								kumari.nisha.de@gmail.com
							</a>
						</Button>
					</div>
				</SpotlightCard>
			</Reveal>
		</section>
	);
}
