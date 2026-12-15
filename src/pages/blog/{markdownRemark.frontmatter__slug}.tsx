// biome-ignore-all lint/style/useFilenamingConvention: Gatsby File System Route API; the braces and the field path in the name define the route.
import type { HeadFC, PageProps } from "gatsby";
import { graphql } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { SEO } from "../../components";
import ShareButtons from "../../components/blog/share_button";
import Layout from "../../layouts/mainLayout";
import "./blogContent.css";

const HTML_TAG = /<[^>]*>/gu;
const WHITESPACE = /\s/gu;

export default function BlogPostTemplate({ data, location: { href: url } }: PageProps<Queries.BlogPostQuery>) {
	const html = data.markdownRemark?.html ?? "";
	const frontmatter = data.markdownRemark?.frontmatter;
	const title = frontmatter?.title ?? "";
	const featuredImg = getImage(frontmatter?.featuredImage?.childImageSharp?.gatsbyImageData ?? null);
	return (
		<Layout>
			<div className="mx-auto flex w-[80vw] max-w-[1024px] min-w-[320px] flex-col items-start justify-center gap-6 py-16 [&_.gatsby-image-wrapper]:mx-auto [&_.gatsby-image-wrapper]:mb-0 [&_.gatsby-image-wrapper]:w-full [&_.gatsby-image-wrapper]:rounded-2xl [&_.gatsby-image-wrapper]:p-0">
				{featuredImg ? <GatsbyImage alt={title} aria-placeholder={title} image={featuredImg} /> : null}
				<div className="flex w-full flex-row items-center justify-between gap-6">
					<div className="flex flex-row items-center gap-6 rounded-lg p-4">
						<img
							alt={title}
							className="mx-auto size-14 rounded-full object-scale-down"
							height={56}
							src="https://nishakumari.art/static/3ac0be86d11bc04145b23b3a655962e5/6e082/person.webp"
							width={56}
						/>
						<div className="flex h-full flex-col items-start justify-center gap-1">
							<span className="text-foreground text-xl font-semibold">Nisha Kumari</span>
							<span className="text-muted-foreground flex flex-row flex-wrap items-center gap-2 font-light">
								{frontmatter?.date} · <span>{minutesToRead(html)}</span>
							</span>
						</div>
					</div>
					<div className="group text-foreground relative flex cursor-pointer flex-row items-center justify-center gap-4 p-8 text-lg">
						<svg
							aria-hidden="true"
							fill="none"
							height="24"
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2"
							width="24"
							xmlns="http://www.w3.org/2000/svg"
						>
							<circle cx="18" cy="5" r="3" />
							<circle cx="6" cy="12" r="3" />
							<circle cx="18" cy="19" r="3" />
							<path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
						</svg>
						<ShareButtons description={frontmatter?.executiveSummary ?? ""} url={url} />
					</div>
				</div>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: HTML that gatsby-transformer-remark renders at build time from this repo's own Markdown. */}
				<div className="html-content" dangerouslySetInnerHTML={{ __html: html }} />
			</div>
		</Layout>
	);
}

export const Head: HeadFC<Queries.BlogPostQuery> = ({ data, location }) => {
	const frontmatter = data.markdownRemark?.frontmatter;

	return (
		<SEO
			description={frontmatter?.executiveSummary ?? undefined}
			image={frontmatter?.featuredImage?.publicURL ?? undefined}
			keyWords={frontmatter?.keywords?.split(",")}
			pathname={location.pathname}
			title={frontmatter?.title ?? undefined}
		/>
	);
};

// fallow-ignore-next-line unused-export — Gatsby's page-query convention picks this up by name, not import
export const pageQuery = graphql`
  query BlogPost($id: String!) {
    markdownRemark(id: { eq: $id }) {
      html
      frontmatter {
        date
        slug
        title
        executiveSummary
        keywords
        featuredImage {
          publicURL
          childImageSharp {
            gatsbyImageData(width: 1200)
          }
        }
      }
    }
  }
`;

const minutesToRead = (text: string) => {
	const wordsPerMinute = 250;

	const numberOfWords = text.replace(HTML_TAG, "").split(WHITESPACE).length;
	return `${Math.ceil(numberOfWords / wordsPerMinute)} min read`;
};
