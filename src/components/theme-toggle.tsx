import { MoonIcon, SunIcon } from "lucide-react";
import type React from "react";
import { useCallback } from "react";
import useTheme, { originOf, ROAST_LABEL } from "../hooks/use-theme";

interface ThemeToggleProps extends React.ComponentPropsWithoutRef<"button"> {}

export function ThemeToggle({ className = "", ...props }: ThemeToggleProps) {
	const { theme, next, toggleTheme } = useTheme();
	const handleClick = useCallback(
		(e: React.MouseEvent<HTMLButtonElement>) => toggleTheme(originOf(e.currentTarget)),
		[toggleTheme]
	);

	return (
		<button
			aria-label={`Switch to ${ROAST_LABEL[next].toLowerCase()}`}
			className={`border-default-200 bg-card text-muted-foreground hover:text-accent-foreground flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 focus:outline-none ${className}`}
			onClick={handleClick}
			title={ROAST_LABEL[next]}
			type="button"
			{...props}
		>
			{theme === "dark" ? <SunIcon size={18} strokeWidth={1.5} /> : <MoonIcon size={18} strokeWidth={1.5} />}
		</button>
	);
}
