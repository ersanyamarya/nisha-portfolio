import { graphql, useStaticQuery } from "gatsby";
import type React from "react";

type SEOProps = {
	children?: React.ReactNode;
	description?: string;
	image?: string;
	keyWords?: string[];
	pathname?: string;
	title?: string;
};

export function SEO({ title, description, pathname, image, keyWords, children }: SEOProps) {
	const data = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
          description
          twitterUsername
          linkedinUsername
          image
          siteUrl
          keyWords
        }
      }
    }
  `);

	const {
		title: defaultTitle,
		description: defaultDescription,
		image: defaultImage,
		siteUrl,
		twitterUsername,
		keyWords: defaultKeyWords,
	} = data.site.siteMetadata;

	const seo = {
		title: title ? `${defaultTitle} | ${title}` : defaultTitle,
		description: description || defaultDescription,
		image: `${siteUrl}${image || defaultImage}`,
		url: `${siteUrl}${pathname || "/"}`,
		twitterUsername,
		keyWords: [...new Set<string>([...defaultKeyWords, ...(keyWords || [])])].join(", "),
	};

	return (
		<>
			<title>{seo.title}</title>
			<meta content={seo.description} name="description" />
			<meta content={seo.image} name="image" />
			<meta content={seo.keyWords} name="keywords" />

			{/* Canonical */}
			<link href={seo.url} rel="canonical" />

			{/* Twitter   */}
			<meta content="summary_large_image" name="twitter:card" />
			<meta content={seo.title} name="twitter:title" />
			<meta content={seo.url} name="twitter:url" />
			<meta content={seo.description} name="twitter:description" />
			<meta content={seo.image} name="twitter:image" />
			<meta content={seo.twitterUsername} name="twitter:creator" />

			{/* Open Graph */}
			<meta content={seo.url} property="og:url" />
			<meta content={seo.title} property="og:title" />
			<meta content={seo.description} property="og:description" />
			<meta content={seo.image} property="og:image" />
			<meta content="website" property="og:type" />
			<meta content={seo.title} property="og:site_name" />
			<meta content="en_US" property="og:locale" />

			{children}
		</>
	);
}
