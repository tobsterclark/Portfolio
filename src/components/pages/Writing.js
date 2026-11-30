import React, { forwardRef } from "react";
import { Link } from "react-router-dom";
import { articles } from "../../content";

const Writing = forwardRef(({ onBackClick }, ref) => {
	return (
		<div ref={ref} className="flex w-full flex-col items-center gap-y-5 px-5 js-fadeIn">
			<h1 className="header1">Writing</h1>
			{articles.map((article) => (
				<div key={article.id} className="w-full md:w-2/3 flex flex-col gap-y-5 rounded-lg shadow-2xl dark:bg-slate-700 px-5 py-5">
					<h2 className="text-2xl font-masthead dark:text-white text-black">{article.title}</h2>
					<span>{article.blurb}</span>
					<Link to={"/writing/" + article.id} className="btn-primary w-fit">
						Read more
					</Link>
				</div>
			))}
		</div>
	);
});

export default Writing;
