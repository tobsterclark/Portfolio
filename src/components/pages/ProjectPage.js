import React from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../../content";
import Detail from "./Detail";

export default function ProjectPage() {
	const { id } = useParams();
	const project = projects.find((p) => p.id === id);

	if (!project) {
		return (
			<div className="w-screen bg-white dark:bg-slate-900 flex justify-center min-h-screen">
				<div className="w-full max-w-screen-md px-5 md:px-10 pt-28 flex flex-col gap-y-6">
					<h1 className="header1">Project not found</h1>
					<Link to="/#projects" state={{ sent: "btn" }} className="btn-primary w-fit">
						Back to projects
					</Link>
				</div>
			</div>
		);
	}

	return <Detail title={project.name} blurb={project.blurb} stack={project.stack} links={project.links} sourceNote={project.sourceNote} sections={project.sections} backHash="#projects" backLabel="Back to projects" />;
}
