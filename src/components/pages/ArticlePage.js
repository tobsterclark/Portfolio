import React from "react";
import { Link, useParams } from "react-router-dom";
import { articles } from "../../content";
import Detail from "./Detail";

export default function ArticlePage() {
	const { id } = useParams();
	const article = articles.find((a) => a.id === id);

	if (!article) {
		return (
			<div className="mx-auto max-w-5xl px-5 sm:px-8 pt-16 pb-24 flex flex-col gap-y-6">
				<h1 className="text-4xl font-semibold tracking-tight">Article not found</h1>
				<Link to="/#writing" className="text-link w-fit inline-flex items-center min-h-[44px]">
					Back to writing
				</Link>
			</div>
		);
	}

	return <Detail title={article.title} blurb={article.blurb} sections={article.sections} backHash="#writing" backLabel="Back to writing" />;
}
