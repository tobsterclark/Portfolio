import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Sections from "../Blocks";
import Inline from "../Inline";

// Page layout shared by the project and article write-ups.
export default function Detail({ title, blurb, stack, links, sourceNote, sections, backHash, backLabel }) {
	useEffect(() => {
		window.scrollTo({ top: 0 });
		const previous = document.title;
		document.title = title + " | Toby Clark";
		return () => {
			document.title = previous;
		};
	}, [title]);

	return (
		<div className="w-screen bg-white dark:bg-slate-900 text-sm md:text-base justify-center flex min-h-screen">
			<article className="w-full max-w-screen-md px-5 md:px-10 pt-28 pb-20 flex flex-col gap-y-6">
				<Link to={"/" + backHash} state={{ sent: "btn" }} className="w-fit text-blue-500 hover:underline">
					&larr; {backLabel}
				</Link>
				<h1 className="header1">{title}</h1>
				<p className="leading-relaxed">{blurb}</p>
				{stack && (
					<div className="flex gap-1 flex-wrap text-black">
						{stack.map((s) => (
							<span key={s} className="widget bg-blue-300">
								{s}
							</span>
						))}
					</div>
				)}
				{links && links.length > 0 && (
					<ul className="flex flex-col gap-y-1">
						{links.map((l) => (
							<li key={l.href}>
								<a href={l.href} target="_blank" rel="noreferrer noopener" className="text-blue-500 underline">
									{l.label}
								</a>
							</li>
						))}
					</ul>
				)}
				{sourceNote && (
					<p className="italic">
						<Inline text={sourceNote} />
					</p>
				)}
				<Sections sections={sections} />
				<Link to={"/" + backHash} state={{ sent: "btn" }} className="btn-primary w-fit mt-10">
					{backLabel}
				</Link>
			</article>
		</div>
	);
}
