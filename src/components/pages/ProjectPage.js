import React from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../../content";
import Detail from "./Detail";

export default function ProjectPage() {
	const { id } = useParams();
	const project = projects.find((p) => p.id === id);

	if (!project) {
		return (
			<div className="mx-auto max-w-5xl px-5 sm:px-8 pt-16 pb-24 flex flex-col gap-y-6">
				<h1 className="text-4xl font-semibold tracking-tight">Project not found</h1>
				<Link to="/#projects" className="text-link w-fit inline-flex items-center min-h-[44px]">
					Back to projects
				</Link>
			</div>
		);
	}

	return <Detail title={project.name} blurb={project.blurb} stack={project.stack} links={project.links} sourceNote={project.sourceNote} sections={project.sections} backHash="#projects" backLabel="Back to projects" />;
}
