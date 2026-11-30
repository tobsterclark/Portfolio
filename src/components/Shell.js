import React, { useEffect, useLayoutEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import Header from "./Header";

// Scroll handling for a router that renders everything in one document:
// jump to a #section, restore the position on back/forward, otherwise start at the top.
function useScroll() {
	const { pathname, hash, key } = useLocation();
	const type = useNavigationType();
	const positions = useRef({});
	const current = useRef(key);

	useEffect(() => {
		if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
		const onScroll = () => {
			positions.current[current.current] = window.scrollY;
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useLayoutEffect(() => {
		current.current = key;
		const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
		const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (target) {
			target.scrollIntoView({ behavior: type === "POP" || calm ? "instant" : "smooth" });
		} else if (type === "POP" && positions.current[key] !== undefined) {
			window.scrollTo({ top: positions.current[key], behavior: "instant" });
		} else {
			window.scrollTo({ top: 0, behavior: "instant" });
		}
	}, [pathname, hash, key, type]);
}

export default function Shell() {
	useScroll();
	return (
		<>
			<a href="#content" onClick={(e) => { e.preventDefault(); const m = document.getElementById("content"); if (m) { m.focus(); m.scrollIntoView(); } }} className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-surface focus:text-ink focus:border focus:border-rule focus:px-3 focus:py-2 focus:rounded">
				Skip to content
			</a>
			<Header />
			<main id="content" tabIndex={-1} className="outline-none">
				<Outlet />
			</main>
		</>
	);
}
