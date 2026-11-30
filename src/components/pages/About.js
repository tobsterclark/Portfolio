import React, { forwardRef, useState } from "react";
import picture from "../../images/profile.jpg";
import { profile } from "../../content";
import Inline from "../Inline";

const About = forwardRef(({ onBackClick }, ref) => {
	const [currentRole, setCurrentRole] = useState(0);
	const role = profile.roles[currentRole];

	return (
		<div ref={ref} className="w-full flex flex-col justify-between items-center">
			<div className="flex justify-between w-full items-center p-10">
				<div className="flex flex-col gap-y-3 w-full md:w-1/2 text-center js-slideLeft">
					<h1 className="header1">About Me</h1>
					{profile.intro.map((paragraph) => (
						<span key={paragraph}>{paragraph}</span>
					))}
				</div>
				<img className="w-1/3 hidden items-center md:flex shadow-2xl rounded-full js-slideLeft" alt="Toby Clark" src={picture} />
			</div>
			<div className="items-center flex flex-col pb-10 js-fadeIn w-full">
				<h1 className="header1">Experience</h1>
				<div className="w-full lg:w-2/3 flex md:flex-row flex-col gap-10 shadow-2xl dark:bg-slate-700 rounded-lg p-2 sm:p-10">
					<div className="w-full items-start flex-wrap sm:flex-nowrap overflow-hidden py-5 justify-start sm:justify-center flex md:flex-col gap-y-5 md:w-1/3">
						{profile.roles.map((r, i) => (
							<button
								key={r.org}
								onClick={() => setCurrentRole(i)}
								aria-pressed={currentRole === i}
								className={
									"p-2 w-full text-left border-b-2 md:border-b-0 md:border-l-2 duration-150 " +
									(currentRole === i ? "border-blue-500" : "border-slate-300 border-2 sm:border-transparent rounded-lg bg-opacity-50 hover:bg-blue-300 hover:text-black")
								}
							>
								{r.org}
							</button>
						))}
					</div>
					<div className="md:w-2/3 px-5">
						<div className="w-full flex flex-col gap-y-5 justify-end">
							<div className="flex flex-col">
								<span className="text-2xl font-masthead">
									{role.org} <span className="font-sans">{role.where}</span>
								</span>
								<span className="text-xl">{role.when}</span>
							</div>
							<span className="leading-relaxed">{role.text}</span>
						</div>
					</div>
				</div>
			</div>
			<div className="items-center flex flex-col pb-10 js-fadeIn w-full">
				<h1 className="header1">Stack</h1>
				<dl className="w-full lg:w-2/3 flex flex-col gap-y-5 shadow-2xl dark:bg-slate-700 rounded-lg p-5 sm:p-10">
					{profile.stack.map((row) => (
						<div key={row.label} className="flex flex-col sm:flex-row sm:gap-x-5">
							<dt className="sm:w-1/4 flex-none font-masthead text-lg">{row.label}</dt>
							<dd className="leading-relaxed">
								<Inline text={row.value} />
							</dd>
						</div>
					))}
				</dl>
			</div>
		</div>
	);
});

export default About;
