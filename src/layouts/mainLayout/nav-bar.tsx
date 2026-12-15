import { Link } from "gatsby";
import { MenuIcon, XIcon } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "../../components";
import useScrollPosition from "../../hooks/use-scroll-position";
import Contact from "../../sections/contact";

const NAVIGATION_LINKS = [
	{ name: "Work", path: "/#work" },
	{ name: "Process", path: "/#process" },
	{ name: "About", path: "/#about" },
	{ name: "Kind words", path: "/#recommendations" },
];

const navLinkClasses =
	"relative text-sm font-medium tracking-wide uppercase text-foreground transition-colors duration-300 hover:text-accent-foreground after:absolute after:bottom-[-6px] after:left-1/2 after:h-px after:w-0 after:-translate-x-1/2 after:bg-primary after:transition-all after:duration-300 after:content-[''] hover:after:w-full";

export default function NavBar() {
	const [showContact, setShowContact] = useState(false);
	const [isMenuOpen, setMenuOpen] = useState(false);
	const scrollPosition = useScrollPosition();
	const [scrollPct, setScrollPct] = useState(0);

	const isScrolled = scrollPosition > 8;

	useEffect(() => {
		const max = document.documentElement.scrollHeight - document.documentElement.clientHeight;
		setScrollPct(max > 0 ? Math.min((scrollPosition / max) * 100, 100) : 0);
	}, [scrollPosition]);

	// The mobile sheet covers the page; letting the page scroll behind it feels broken.
	useEffect(() => {
		document.body.style.overflow = isMenuOpen ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [isMenuOpen]);

	const closeMenu = useCallback(() => setMenuOpen(false), []);
	const toggleMenu = useCallback(() => setMenuOpen((open) => !open), []);
	const openContact = useCallback(() => setShowContact(true), []);
	const closeContact = useCallback(() => setShowContact(false), []);
	const openContactFromMenu = useCallback(() => {
		setShowContact(true);
		setMenuOpen(false);
	}, []);

	return (
		<>
			<Contact onClose={closeContact} open={showContact} />

			{/* Brew-progress line: how far down the pour you are. */}
			<div className="fixed top-0 right-0 left-0 z-50 h-[2px] bg-transparent">
				<div className="bg-primary h-full transition-[width] duration-150" style={{ width: `${scrollPct}%` }} />
			</div>

			<header className="fixed top-0 right-0 left-0 z-40 px-4 py-4 md:px-8">
				<nav
					className={`mx-auto flex h-16 w-full max-w-7xl items-center justify-between rounded-full px-5 transition-all duration-300 md:px-6 ${
						isScrolled ? "glass-panel" : "border border-transparent bg-transparent"
					}`}
				>
					<Logo />

					<div className="hidden items-center gap-8 md:flex">
						{NAVIGATION_LINKS.map((link) => (
							<Link activeClassName="text-accent-foreground" className={navLinkClasses} key={link.name} to={link.path}>
								{link.name}
							</Link>
						))}

						<div className="flex items-center gap-2">
							<Button asChild size="sm" variant="outline">
								<a href="/Nisha_Kumari_Berlin_Resume.pdf" rel="noopener noreferrer" target="_blank" title="Resume">
									Resume
								</a>
							</Button>
							<Button onClick={openContact} size="sm">
								Let's brew
							</Button>
						</div>
					</div>

					<div className="flex items-center gap-1 md:hidden">
						<button
							aria-expanded={isMenuOpen}
							aria-label={isMenuOpen ? "Close menu" : "Open menu"}
							className="text-foreground hover:text-accent-foreground flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors focus:outline-none"
							onClick={toggleMenu}
							type="button"
						>
							{isMenuOpen ? <XIcon size={22} strokeWidth={1.5} /> : <MenuIcon size={22} strokeWidth={1.5} />}
						</button>
					</div>
				</nav>

				{/* Mobile sheet */}
				<div
					className={`glass-panel absolute top-24 right-4 left-4 flex flex-col gap-1 rounded-3xl p-4 transition-all duration-300 md:hidden ${
						isMenuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
					}`}
				>
					{NAVIGATION_LINKS.map((link) => (
						<Link
							activeClassName="text-accent-foreground"
							className="text-foreground hover:bg-accent hover:text-accent-foreground rounded-2xl px-4 py-3 text-sm font-medium tracking-wide uppercase transition-colors"
							key={link.name}
							onClick={closeMenu}
							to={link.path}
						>
							{link.name}
						</Link>
					))}

					<div className="border-border mt-2 flex flex-col gap-2 border-t pt-4">
						<Button asChild size="lg" variant="outline">
							<a
								href="/Nisha_Kumari_Berlin_Resume.pdf"
								onClick={closeMenu}
								rel="noopener noreferrer"
								target="_blank"
								title="Resume"
							>
								Resume
							</a>
						</Button>
						<Button onClick={openContactFromMenu} size="lg">
							Let's brew
						</Button>
					</div>
				</div>
			</header>

			{isMenuOpen ? (
				<button
					aria-hidden="true"
					className="bg-default-950/15 fixed inset-0 z-30 cursor-default backdrop-blur-sm md:hidden"
					onClick={closeMenu}
					tabIndex={-1}
					type="button"
				/>
			) : null}
		</>
	);
}
