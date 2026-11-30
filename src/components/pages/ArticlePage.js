import React from "react";
import { Link, useParams } from "react-router-dom";
import { articles } from "../../content";
import Detail from "./Detail";

export default function ArticlePage() {
	const { id } = useParams();
	const article = articles.find((a) => a.id === id);

	if (!article) {
		return (
			<div className="w-screen bg-white dark:bg-slate-900 flex justify-center min-h-screen">
				<div className="w-full max-w-screen-md px-5 md:px-10 pt-28 flex flex-col gap-y-6">
					<h1 className="header1">Article not found</h1>
					<Link to="/#writing" state={{ sent: "btn" }} className="btn-primary w-fit">
						Back to writing
					</Link>
				</div>
			</div>
		);
	}

	return <Detail title={article.title} blurb={article.blurb} sections={article.sections} backHash="#writing" backLabel="Back to writing" />;
}
