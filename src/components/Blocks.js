import React from "react";
import Inline from "./Inline";

const tagStyles = {
	DEAD: { chip: "text-muted border-rule", dot: "bg-muted" },
	LIVE: { chip: "text-ok border-ok/50", dot: "bg-ok" },
	BUILDING: { chip: "text-accent border-accent/50", dot: "bg-accent" },
	NEXT: { chip: "text-warn border-warn/50", dot: "bg-warn" },
};
const fallbackTag = tagStyles.DEAD;

export const slug = (heading) =>
	heading
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");

const body = "text-[1.0625rem] leading-[1.7]";

function BlockView({ block }) {
	switch (block.kind) {
		case "p":
			return (
				<p className={body + " measure"}>
					<Inline text={block.text} />
				</p>
			);
		case "list":
			return (
				<ul className={body + " measure list-disc pl-5 marker:text-muted flex flex-col gap-y-3"}>
					{block.items.map((item) => (
						<li key={item} className="pl-1">
							<Inline text={item} />
						</li>
					))}
				</ul>
			);
		case "flow":
			return (
				<ol className="measure border-t border-rule">
					{block.steps.map((s, i) => (
						<li key={s.title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 py-4 border-b border-rule">
							<span className="font-mono text-sm text-muted pt-[0.2rem]">{i + 1}</span>
							<span className="flex flex-col gap-y-1 min-w-0">
								<strong className="font-semibold text-[1.0625rem]">{s.title}</strong>
								<span className="leading-[1.65]">
									<Inline text={s.text} />
								</span>
							</span>
						</li>
					))}
				</ol>
			);
		case "log":
			return (
				<ol className="measure ml-1.5 border-l border-rule flex flex-col gap-y-7">
					{block.rows.map((r) => {
						const t = tagStyles[r.tag] || fallbackTag;
						return (
							<li key={r.title} className="relative pl-6 flex flex-col gap-y-1.5">
								<span aria-hidden="true" className={"absolute -left-[4.5px] top-2 h-2 w-2 rounded-full " + t.dot} />
								<span className="flex flex-wrap items-center gap-x-3 gap-y-1">
									<span className={"font-mono text-xs border rounded px-1.5 py-px " + t.chip}>{r.tag}</span>
									<span className="font-mono text-sm text-muted">{r.when}</span>
								</span>
								<strong className="font-semibold text-[1.0625rem]">{r.title}</strong>
								<span className="leading-[1.65]">
									<Inline text={r.text} />
								</span>
							</li>
						);
					})}
				</ol>
			);
		case "excerpt":
			return (
				<figure className="measure border border-rule bg-surface rounded-md overflow-hidden">
					<figcaption className="font-mono text-xs text-muted px-4 py-2 border-b border-rule">{block.source}</figcaption>
					<blockquote className="m-0 px-4 py-3 font-mono text-[0.875rem] leading-[1.65] whitespace-pre-wrap break-words">
						<Inline text={block.text} />
					</blockquote>
				</figure>
			);
		case "facts":
			return (
				<dl className="measure border-t border-rule">
					{block.rows.map((r) => (
						<div key={r.label} className="grid sm:grid-cols-[9rem_minmax(0,1fr)] gap-x-5 gap-y-1 py-3 border-b border-rule">
							<dt className="font-mono text-[0.8125rem] text-muted pt-[0.2rem]">{r.label}</dt>
							<dd className="leading-[1.65]">
								<Inline text={r.value} />
							</dd>
						</div>
					))}
				</dl>
			);
		case "figures":
			return (
				<div className={"grid gap-5 " + (block.items.length > 1 ? "md:grid-cols-2" : "")}>
					{block.items.map((it) => (
						<figure key={it.src} className="m-0 min-w-0" style={block.items.length === 1 ? { maxWidth: it.width } : undefined}>
							<img src={it.src} width={it.width} height={it.height} alt={it.alt} loading="lazy" decoding="async" className="block w-full h-auto border border-muted/40 rounded" />
							<figcaption className="font-mono text-xs leading-relaxed text-muted mt-2">{it.caption}</figcaption>
						</figure>
					))}
				</div>
			);
		default:
			return null;
	}
}

export default function Sections({ sections }) {
	return (
		<>
			{sections.map((s) => (
				<section key={s.heading} aria-labelledby={"h-" + slug(s.heading)} id={slug(s.heading)} className="scroll-mt-20 mt-14 flex flex-col gap-y-5">
					<h2 id={"h-" + slug(s.heading)} className="text-2xl font-semibold tracking-tight">
						{s.heading}
					</h2>
					{s.blocks.map((b, i) => (
						<BlockView key={i} block={b} />
					))}
				</section>
			))}
		</>
	);
}
