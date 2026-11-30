import React from "react";
import Inline from "./Inline";

const tagStyles = {
	DEAD: "bg-gray-300",
	LIVE: "bg-green-300",
	BUILDING: "bg-blue-300",
	NEXT: "bg-yellow-200",
};

const card = "rounded-lg shadow-2xl bg-white dark:bg-slate-700";

function BlockView({ block }) {
	switch (block.kind) {
		case "p":
			return (
				<p className="leading-relaxed">
					<Inline text={block.text} />
				</p>
			);
		case "list":
			return (
				<ul className="px-5 list-disc w-full flex flex-col gap-y-2">
					{block.items.map((item) => (
						<li key={item} className="px-2 leading-relaxed">
							<Inline text={item} />
						</li>
					))}
				</ul>
			);
		case "flow":
			return (
				<ol className="flex flex-col gap-y-3">
					{block.steps.map((s, i) => (
						<li key={s.title} className={card + " p-4 flex gap-x-4 items-start"}>
							<span className="widget bg-blue-300 text-black flex-none">{i + 1}</span>
							<span className="flex flex-col gap-y-1 min-w-0">
								<strong className="font-masthead text-lg font-normal">{s.title}</strong>
								<span className="leading-relaxed">
									<Inline text={s.text} />
								</span>
							</span>
						</li>
					))}
				</ol>
			);
		case "log":
			return (
				<ol className="flex flex-col gap-y-3">
					{block.rows.map((r) => (
						<li key={r.title} className={card + " p-4 flex flex-col gap-y-2"}>
							<span className="flex flex-wrap items-center gap-2">
								<span className={"widget text-black " + (tagStyles[r.tag] || "bg-gray-300")}>{r.tag}</span>
								<span>{r.when}</span>
							</span>
							<strong className="font-masthead text-lg font-normal">{r.title}</strong>
							<span className="leading-relaxed">
								<Inline text={r.text} />
							</span>
						</li>
					))}
				</ol>
			);
		case "excerpt":
			return (
				<figure className="border-l-4 border-blue-500 bg-slate-100 dark:bg-slate-800 rounded-r-lg px-5 py-4 flex flex-col gap-y-2">
					<blockquote className="whitespace-pre-wrap break-words italic">{block.text}</blockquote>
					<figcaption className="text-xs opacity-80">from {block.source}</figcaption>
				</figure>
			);
		case "facts":
			return (
				<dl className={card + " p-4 sm:p-5 flex flex-col gap-y-3"}>
					{block.rows.map((r) => (
						<div key={r.label} className="flex flex-col sm:flex-row sm:gap-x-5">
							<dt className="sm:w-1/4 flex-none font-masthead">{r.label}</dt>
							<dd className="leading-relaxed">
								<Inline text={r.value} />
							</dd>
						</div>
					))}
				</dl>
			);
		default:
			return null;
	}
}

export default function Sections({ sections }) {
	return (
		<>
			{sections.map((s) => (
				<section key={s.heading} className="flex flex-col gap-y-4">
					<h2 className="text-2xl font-masthead pt-4 dark:text-white text-black">{s.heading}</h2>
					{s.blocks.map((b, i) => (
						<BlockView key={i} block={b} />
					))}
				</section>
			))}
		</>
	);
}
