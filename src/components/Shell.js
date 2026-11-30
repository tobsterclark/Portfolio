import React, { useEffect, useRef } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";

// The page frame shared by every route: header, light/dark handling and the white body.
export default function Shell() {
	const main = useRef();

	useEffect(() => {
		const media = window.matchMedia("(prefers-color-scheme: dark)");

		//Checking initial light or dark mode
		main.current.classList.add(media.matches ? "dark" : "light");

		//Adding a listener for if system lightmode changes
		const lightMode = (event) => {
			if (!main.current) return;
			main.current.classList.add(event.matches ? "dark" : "light");
			main.current.classList.remove(event.matches ? "light" : "dark");
		};

		media.addEventListener("change", lightMode);

		return function cleanup() {
			media.removeEventListener("change", lightMode);
		};
	}, []);

	return (
		<div id="main" ref={main} className="h-full overflow-hidden no-scrollbar">
			<div className="z-50">
				<Header main={main} />
			</div>
			<div id="body" className="z-10 w-full h-full overflow-y-hidden overflow-x-hidden relative items-center bg-white">
				<div className="dark:text-gray-300 text-black">
					<Outlet />
				</div>
			</div>
		</div>
	);
}
