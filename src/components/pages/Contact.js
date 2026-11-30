import React, { forwardRef } from "react";
import { profile } from "../../content";

const Contact = forwardRef(({ onBackClick }, ref) => {
	return (
		<div ref={ref} className="flex w-full flex-col md:flex-row items-center gap-y-5 p-1 md:p-10">
			<div className="w-full md:w-1/2 flex justify-center flex-col text-center md:text-left md:border-l-2 border-blue-500 px-5">
				<h1 className="header1">Contact Me</h1>
			</div>
			<ul className="w-full md:w-1/2 flex flex-col rounded-lg shadow-2xl dark:bg-slate-700 gap-y-5 py-5 px-5 sm:px-10 break-words">
				{profile.contact.map((c) => (
					<li key={c.label} className="flex flex-col sm:flex-row sm:gap-x-5">
						<span className="sm:w-1/4 flex-none font-masthead">{c.label}</span>
						<a href={c.href} target={c.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer noopener" className="text-blue-500 underline min-w-0 break-words">
							{c.text}
						</a>
					</li>
				))}
			</ul>
		</div>
	);
});

export default Contact;
