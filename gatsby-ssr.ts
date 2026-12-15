import React from "react";

const THEME_SCRIPT = `
(function () {
  try {
    var stored = window.localStorage.getItem('theme');
    if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export const onRenderBody = ({ setHtmlAttributes, setPreBodyComponents }) => {
	setHtmlAttributes({ lang: "en" });
	setPreBodyComponents([
		React.createElement("script", {
			key: "theme-init",
			// biome-ignore lint/security/noDangerouslySetInnerHtml: a constant inline script that must run before first paint; as a text child React would HTML-escape its quotes.
			dangerouslySetInnerHTML: { __html: THEME_SCRIPT },
		}),
	]);
};
