import { useState, useEffect } from "react";

export const useIntersection = (element, rootMargin, threshold) => {
	const [isVisible, setState] = useState(false);

	useEffect(() => {
		const node = element.current;

		const observer = new IntersectionObserver(
			([entry]) => {
				setState(entry.isIntersecting);
			},
			{ rootMargin: rootMargin, threshold: threshold }
		);

		node && observer.observe(node);

		return function cleanup() {
			//The ref is already empty by the time the page unmounts, so keep the node itself
			node && observer.unobserve(node);
		};

		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return isVisible;
};
