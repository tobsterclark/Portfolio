import React from "react";
import { featured, shorts, articles, profile } from "../content";
import Entry from "./Entry";
import Inline from "./Inline";
import Portrait from "./Portrait";

// A home page section: heading in a left rail on wide screens, content beside it.
function Section({ id, title, children }) {
	return (
		<section id={id} aria-labelledby={id + "-title"} className="scroll-mt-14 border-t border-rule py-14 md:py-20">
			<div className="mx-auto max-w-5xl px-5 sm:px-8 lg:grid lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-x-12">
				<h2 id={id + "-title"} className="text-2xl font-semibold tracking-tight mb-8 lg:mb-0">
					{title}
				</h2>
				<div className="min-w-0">{children}</div>
			</div>
		</section>
	);
}

const rowLabel = "font-mono text-[0.8125rem] text-muted pt-[0.25rem]";

export default function App() {
	return (
		<div id="home">
			<section id="about" aria-labelledby="name" className="scroll-mt-14 mx-auto max-w-5xl px-5 sm:px-8 pt-8 pb-12 md:pt-20 md:pb-20 grid gap-10 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-14 items-start">
				<div className="flex flex-col gap-y-6">
					<div>
						<h1 id="name" className="text-5xl md:text-6xl font-semibold tracking-tight leading-none">
							{profile.name}
						</h1>
						<p className="mt-3 font-mono text-[0.9375rem] text-muted">{profile.line}</p>
					</div>
					<div className="flex flex-col gap-y-4 text-lg leading-[1.65] measure">
						{profile.intro.map((p) => (
							<p key={p}>{p}</p>
						))}
					</div>
				</div>
				<Portrait className="w-28 md:w-full aspect-[4/5] rounded-md order-first md:order-none" alt="Toby Clark" />
			</section>

			<Section id="projects" title="Projects">
				{featured.map((p, i) => (
					<Entry key={p.id} to={"/projects/" + p.id} title={p.name} blurb={p.blurb} stack={p.stack} links={p.links} note={p.sourceNote} size={i === 0 ? "lead" : "mid"} cue="Read the write-up" />
				))}
				<div className="md:grid md:grid-cols-2 md:gap-x-10">
					{shorts.map((p) => (
						<Entry key={p.id} to={"/projects/" + p.id} title={p.name} blurb={p.blurb} stack={p.stack} links={p.links} note={p.sourceNote} size="small" cue="Read the write-up" />
					))}
				</div>
			</Section>

			<Section id="writing" title="Writing">
				{articles.map((a) => (
					<Entry key={a.id} to={"/writing/" + a.id} title={a.title} blurb={a.blurb} size="mid" cue="Read the article" />
				))}
			</Section>

			<Section id="experience" title="Experience">
				<div className="border-t border-rule">
					{profile.roles.map((r) => (
						<div key={r.org} className="grid md:grid-cols-[13rem_minmax(0,1fr)] gap-x-8 gap-y-2 py-6 border-b border-rule">
							<div>
								<h3 className="font-semibold text-lg leading-tight">{r.org}</h3>
								<p className="text-muted text-[0.9375rem]">{r.where}</p>
								<p className="font-mono text-[0.8125rem] text-muted mt-1">{r.when}</p>
							</div>
							<p className="text-[1.0625rem] leading-[1.65] measure">{r.text}</p>
						</div>
					))}
				</div>
			</Section>

			<Section id="stack" title="Stack">
				<dl className="border-t border-rule">
					{profile.stack.map((row) => (
						<div key={row.label} className="grid md:grid-cols-[13rem_minmax(0,1fr)] gap-x-8 gap-y-1 py-3.5 border-b border-rule">
							<dt className={rowLabel}>{row.label}</dt>
							<dd className="leading-[1.65] measure">
								<Inline text={row.value} />
							</dd>
						</div>
					))}
				</dl>
			</Section>

			<Section id="contact" title="Contact">
				<dl className="border-t border-rule">
					{profile.contact.map((c) => (
						<div key={c.label} className="grid md:grid-cols-[13rem_minmax(0,1fr)] gap-x-8 gap-y-0.5 py-3 border-b border-rule">
							<dt className={rowLabel}>{c.label}</dt>
							<dd className="min-w-0">
								<a href={c.href} target={c.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer noopener" className="text-link inline-block py-2.5 break-words">
									{c.text}
								</a>
							</dd>
						</div>
					))}
				</dl>
			</Section>
		</div>
	);
}
