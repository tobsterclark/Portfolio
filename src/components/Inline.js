import React from "react";

// Inline text supports `code`, **bold** and [label](https://url) only. Nothing else is parsed.
const PATTERN = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g;

export default function Inline({ text }) {
	const out = [];
	let last = 0;
	for (const m of text.matchAll(PATTERN)) {
		const start = m.index ?? 0;
		if (start > last) out.push(text.slice(last, start));
		if (m[1] !== undefined) {
			out.push(
				<code key={start} className="font-mono text-[0.88em] bg-ink/[0.07] rounded px-1 py-px break-words">
					{m[1]}
				</code>
			);
		} else if (m[2] !== undefined) {
			out.push(<strong key={start}>{m[2]}</strong>);
		} else {
			out.push(
				<a key={start} href={m[4]} target="_blank" rel="noreferrer noopener" className="text-link">
					{m[3]}
				</a>
			);
		}
		last = start + m[0].length;
	}
	if (last < text.length) out.push(text.slice(last));
	return <>{out}</>;
}
