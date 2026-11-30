import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Portrait from "./Portrait";

const links = [
	{ to: "/#projects", label: "Projects", hash: "#projects", path: "/projects/" },
	{ to: "/#writing", label: "Writing", hash: "#writing", path: "/writing/" },
	{ to: "/#experience", label: "Experience", hash: "#experience" },
	{ to: "/#contact", label: "Contact", hash: "#contact" },
];

const sun = (
	<path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2M5.6 5.6l1.4 1.4m10 10 1.4 1.4M3 12h2m14 0h2M5.6 18.4 7 17m10-10 1.4-1.4M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
);
const moon = <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />;

function useTheme() {
	const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

	const apply = (isDark) => {
		document.documentElement.classList.toggle("dark", isDark);
		const meta = document.querySelector('meta[name="theme-color"]');
		if (meta) meta.setAttribute("content", isDark ? "#0f1216" : "#f7f8f9");
		setDark(isDark);
	};

	// Follow the system setting until the visitor picks one with the toggle.
	useEffect(() => {
		const media = window.matchMedia("(prefers-color-scheme: dark)");
		const onChange = (e) => {
			let saved = null;
			try {
				saved = localStorage.getItem("theme");
			} catch (err) {}
			if (!saved) apply(e.matches);
		};
		media.addEventListener("change", onChange);
		return () => media.removeEventListener("change", onChange);
	}, []);

	const toggle = () => {
		const next = !dark;
		try {
			localStorage.setItem("theme", next ? "dark" : "light");
		} catch (err) {}
		apply(next);
	};

	return [dark, toggle];
}

export default function Header() {
	const { hash, pathname } = useLocation();
	const [dark, toggle] = useTheme();

	return (
		<header className="sticky top-0 z-50 bg-bg border-b border-rule">
			<div className="mx-auto max-w-5xl px-3 sm:px-8 h-14 flex items-center justify-between gap-1">
				<Link to="/" aria-label="Toby Clark, home" className="flex items-center gap-3 flex-none rounded p-1.5 -ml-1.5 min-h-[44px]">
					<Portrait className="w-8 h-8 rounded-full" />
					<span className="hidden md:inline font-semibold">Toby Clark</span>
				</Link>
				<nav aria-label="Main" className="flex items-center min-w-0">
					<ul className="flex items-center">
						{links.map((l) => {
							const onRoute = l.path && pathname.startsWith(l.path);
							const here = onRoute ? "page" : pathname === "/" && hash === l.hash ? "location" : undefined;
							return (
								<li key={l.to}>
									<Link to={l.to} aria-current={here} className={"flex items-center min-h-[44px] px-2 sm:px-3 text-[0.8125rem] sm:text-[0.9375rem] hover:text-accent " + (here ? "text-ink font-semibold underline underline-offset-[10px] decoration-2 decoration-accent" : "text-muted")}>
										{l.label}
									</Link>
								</li>
							);
						})}
					</ul>
					<button type="button" onClick={toggle} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} className="flex-none w-11 h-11 flex items-center justify-center rounded text-muted hover:text-accent ml-0.5">
						<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
							{dark ? sun : moon}
						</svg>
					</button>
				</nav>
			</div>
		</header>
	);
}
