import React from "react";
import { Link } from "react-router-dom";
import Inline from "./Inline";

const sizes = {
	lead: { rule: "border-t-2 border-ink", pad: "py-8 md:py-10", title: "text-3xl md:text-4xl", blurb: "text-lg md:text-xl leading-[1.55]" },
	mid: { rule: "border-t border-rule", pad: "py-7 md:py-8", title: "text-2xl md:text-3xl", blurb: "text-[1.0625rem] md:text-lg leading-[1.6]" },
	small: { rule: "border-t border-rule", pad: "py-6", title: "text-xl", blurb: "text-base leading-[1.6]" },
};

// One project or article on the main page. The title link covers the whole entry;
// links inside it sit above that so they stay clickable.
export default function Entry({ to, title, blurb, stack, links, note, size = "mid", cue }) {
	const s = sizes[size];
	const wide = size !== "small";
	return (
		<article className={"relative " + s.rule + " " + s.pad + " grid gap-y-5 gap-x-10 " + (wide && stack ? "md:grid-cols-[minmax(0,1fr)_14rem]" : "")}>
			<div className="flex flex-col gap-y-3 min-w-0">
				<h3 className={s.title + " font-semibold tracking-tight leading-tight"}>
					<Link to={to} className="stretch hover:text-accent">
						{title}
					</Link>
				</h3>
				<p className={s.blurb + " text-muted measure"}>{blurb}</p>
				{(links && links.length > 0) || note ? (
					<div className="relative z-10 flex flex-col text-[0.9375rem]">
						{(links || []).map((l) => (
							<a key={l.href} href={l.href} target="_blank" rel="noreferrer noopener" className="text-link w-fit py-2">
								{l.label}
							</a>
						))}
						{note && (
							<span className="text-muted pb-1">
								<Inline text={note} />
							</span>
						)}
					</div>
				) : null}
				<span aria-hidden="true" className="text-[0.9375rem] text-accent mt-1">
					{cue}
				</span>
			</div>
			{stack && (
				<ul className={"flex flex-wrap gap-1.5 content-start " + (wide ? "md:flex-col md:items-start md:pt-2" : "")} aria-label={title + " stack"}>
					{stack.map((t) => (
						<li key={t} className="chip">
							{t}
						</li>
					))}
				</ul>
			)}
		</article>
	);
}
