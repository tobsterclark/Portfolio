import React, { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Writing from "./pages/Writing";
import { useIntersection } from "./hooks/useIntersection";
import { animations } from "./animations";

export default function App() {
	const nav = useNavigate();
	const { state, pathname, hash, key } = useLocation();
	const homeRef = useRef();
	const aboutRef = useRef();
	const contactRef = useRef();
	const projectsRef = useRef();
	const writingRef = useRef();

	const aboutViewport = useIntersection(aboutRef, "-40px", 0.2);
	const contactViewport = useIntersection(contactRef, "-40px", 0.6);
	const projectsViewport = useIntersection(projectsRef, "-40px", 0.2);
	const homeViewport = useIntersection(homeRef, "-40px", 0.6);

	const sectionRefs = { "#about": aboutRef, "#projects": projectsRef, "#writing": writingRef, "#contact": contactRef };

	useEffect(() => {
		animations();

		//Coming back from a write-up: jump straight to the section in the address
		const target = sectionRefs[hash];
		if (target && target.current) {
			window.scrollTo({ top: target.current.getBoundingClientRect().top + window.pageYOffset - 105 });
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		var sent = "";
		if (aboutViewport && hash !== "#about" && !homeViewport) {
			nav("#about", { state: { sent: "auto" } });
		} else if (contactViewport && hash !== "#contact") {
			nav("#contact", { state: { sent: "auto" } });
		} else if (projectsViewport && hash !== "#projects" && !aboutViewport && !contactViewport) {
			nav("#projects", { state: { sent: "auto" } });
		} else if (homeViewport && hash !== "#home" && !aboutViewport) {
			nav("#home", { state: { sent: "auto" } });
		}

		if (state) {
			sent = state.sent;
		}

		if (sent !== "auto") {
			if (hash === "" || hash === "#home") {
				window.scrollTo({ top: 0, behavior: "smooth", block: "start" });
			} else if (sectionRefs[hash] && sectionRefs[hash].current) {
				const y = sectionRefs[hash].current.getBoundingClientRect().top + window.pageYOffset - 105;
				window.scrollTo({ top: y, behavior: "smooth", block: "start" });
			}

			nav(hash, { state: { sent: "auto" } });
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [pathname, hash, key, aboutViewport, projectsViewport, contactViewport, homeViewport, nav, state]);

	return (
		<>
			<Home ref={homeRef} className="w-full" />
			<div className="w-screen bg-white dark:bg-slate-900 z-10 text-sm md:text-base justify-center flex">
				<div className="w-full lg:mx-20 max-w-screen-xl items-center overflow-x-hidden py-20 flex flex-col gap-y-20 md:gap-y-60">
					<About ref={aboutRef} />
					<Projects ref={projectsRef} />
					<Writing ref={writingRef} />
					<Contact ref={contactRef} />
				</div>
			</div>
		</>
	);
}
