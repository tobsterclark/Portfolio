import React from "react";
import profile from "../images/profile.jpg";

// The photo has a camera date stamp in the bottom right corner, so it is shown zoomed in on the face.
export default function Portrait({ className = "", alt = "" }) {
	return (
		<span className={"block overflow-hidden bg-rule " + className}>
			<img src={profile} alt={alt} className="block w-full h-full object-cover" style={{ transform: "scale(1.9)", transformOrigin: "46% 30%", objectPosition: "46% 30%" }} />
		</span>
	);
}
