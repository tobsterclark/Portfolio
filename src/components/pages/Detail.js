import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Sections, { slug } from "../Blocks";
import Inline from "../Inline";

// Page layout shared by the project and article write-ups.
export default function Detail({ title, blurb, stack, links, sourceNote, sections, backHash, backLabel }) {
	useEffect(() => {
		const previous = document.title;
		document.title = title + " | Toby Clark";
		return () => {
			document.title = previous;
		};
	}, [title]);

	return (
		<div className="mx-auto max-w-5xl px-5 sm:px-8 pt-8 pb-24 lg:grid lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-x-12">
			<aside className="mb-8 lg:mb-0">
				<div className="lg:sticky lg:top-24 flex flex-col gap-y-8">
					<Link to={"/" + backHash} className="text-link w-fit inline-flex items-center min-h-[44px] lg:min-h-0">
						{backLabel}
					</Link>
					<nav aria-label="On this page" className="hidden lg:block">
						<p className="font-mono text-xs text-muted mb-3">On this page</p>
						<ul className="flex flex-col gap-y-2 border-l border-rule">
							{sections.map((s) => (
								<li key={s.heading}>
									<Link to={"#" + slug(s.heading)} className="block pl-3 -ml-px border-l border-transparent text-[0.875rem] leading-snug text-muted hover:text-accent hover:border-accent">
										{s.heading}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>
			</aside>
			<article className="min-w-0">
				<h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">{title}</h1>
				<p className="mt-5 text-xl leading-[1.55] text-muted measure">{blurb}</p>
				{(stack || (links && links.length > 0) || sourceNote) && (
					<dl className="mt-8 measure border-t border-rule">
						{stack && (
							<div className="grid sm:grid-cols-[6rem_minmax(0,1fr)] gap-x-5 gap-y-2 py-3 border-b border-rule">
								<dt className="font-mono text-[0.8125rem] text-muted pt-[0.2rem]">Stack</dt>
								<dd>
									<ul className="flex flex-wrap gap-1.5">
										{stack.map((s) => (
											<li key={s} className="chip">
												{s}
											</li>
										))}
									</ul>
								</dd>
							</div>
						)}
						{links && links.length > 0 && (
							<div className="grid sm:grid-cols-[6rem_minmax(0,1fr)] gap-x-5 gap-y-1 py-3 border-b border-rule">
								<dt className="font-mono text-[0.8125rem] text-muted pt-[0.2rem]">Links</dt>
								<dd>
									<ul>
										{links.map((l) => (
											<li key={l.href}>
												<a href={l.href} target="_blank" rel="noreferrer noopener" className="text-link">
													{l.label}
												</a>
											</li>
										))}
									</ul>
								</dd>
							</div>
						)}
						{sourceNote && (
							<div className="py-3 border-b border-rule text-muted">
								<Inline text={sourceNote} />
							</div>
						)}
					</dl>
				)}
				<Sections sections={sections} />
				<Link to={"/" + backHash} className="text-link mt-16 inline-flex items-center min-h-[44px]">
					{backLabel}
				</Link>
			</article>
		</div>
	);
}
