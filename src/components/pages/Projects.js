import React, { forwardRef } from "react";
import { Link } from "react-router-dom";
import { projects } from "../../content";

const externalIcon = <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />;
const githubIcon = <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />;

// Projects live in src/content/projects.js. A project with an `img` gets the image layout,
// a project without one gets a text-only card.
const Projects = forwardRef(({ onBackClick }, ref) => {
	const showProjects = () => {
		const output = [];

		projects.forEach((project, iter) => {
			const left = iter % 2 === 0;
			const hasImg = Boolean(project.img);
			const widgets = project.stack.map((widget) => {
				return (
					<span key={widget} className="widget bg-blue-300">
						{widget}
					</span>
				);
			});
			const links = (project.links || []).map((link) => {
				return (
					<a key={link.href} target="_blank" href={link.href} rel="noreferrer" aria-label={link.label} title={link.label} className="flex items-center gap-x-1 hover:text-blue-500">
						<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="h-6 w-6 flex-none" aria-hidden="true">
							{link.href.includes("github.com") ? githubIcon : externalIcon}
						</svg>
						<span className={left ? "text-left" : "text-right"}>{link.label}</span>
					</a>
				);
			});
			const readMore = (
				<Link to={"/projects/" + project.id} className="btn-primary w-fit" aria-label={"Read more about " + project.name}>
					Read more
				</Link>
			);
			const cardClass = "h-fit text-black dark:text-white bg-white dark:bg-slate-700 rounded-lg shadow-2xl px-5 py-5 ";

			output.push(
				<div key={project.id} className="relative flex w-full items-center js-fadeIn">
					<div className={"flex flex-col w-full gap-y-1 sm:gap-y-5 z-20 py-10 " + (left ? "js-slideLeft" : "items-end js-slideRight")}>
						<div className={(hasImg ? "w-1/3 " : "w-full md:w-2/3 ") + "flex flex-col " + (left ? "text-left" : "items-end text-right")}>
							<h1 className="header1">{project.name}</h1>
							<div className={"flex flex-col gap-y-1 " + (left ? "text-left items-start" : "items-end text-right")}>
								{links}
								{project.sourceNote && <span className="py-1 italic">{project.sourceNote}</span>}
							</div>
						</div>

						{hasImg ? (
							<>
								<div className="md:hidden relative w-full rounded-lg bg-contain bg-blend-overlay bg-black bg-opacity-70" style={{ backgroundImage: `url(${project.img})` }}>
									<img src={project.img} className="w-full invisible" alt={"An example of " + project.name} />
									<div className="w-full flex md:contents absolute md:relative top-0 bottom-0 my-auto items-center">
										<span className="h-fit md:w-2/3 xl:w-1/2 text-white dark:md:text-white md:text-black md:bg-white dark:md:bg-slate-700 rounded-lg md:shadow-2xl px-5 py-5">{project.blurb}</span>
									</div>
								</div>

								<div className="w-full hidden md:contents absolute md:relative top-0 bottom-0 my-auto items-center">
									<span className="h-fit md:w-2/3 xl:w-1/2 text-white dark:md:text-white md:text-black md:bg-white dark:md:bg-slate-700 rounded-lg md:shadow-2xl px-5 py-5">{project.blurb}</span>
								</div>
							</>
						) : (
							<span className={cardClass + "w-full md:w-2/3"}>{project.blurb}</span>
						)}

						<div className={(hasImg ? "md:w-2/3 lg:w-1/3 " : "md:w-2/3 ") + "flex gap-1 flex-wrap text-black " + (left ? "pr-1" : "justify-end pl-1")}> {widgets}</div>
						{readMore}
					</div>
					{hasImg && <img src={project.img} className={"xl:w-2/3 md:w-5/6 hidden md:flex rounded-lg absolute z-10 top-0 bottom-0 my-auto " + (left ? "right-0" : "left-0")} alt={"An example of " + project.name} />}
				</div>
			);
		});

		return output;
	};

	return (
		<div ref={ref} className="flex relative px-5 w-full">
			<div className="flex w-full flex-col md:gap-y-24 items-center">{showProjects()}</div>
		</div>
	);
});

export default Projects;
