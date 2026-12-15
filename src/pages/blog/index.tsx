import type { HeadFC, PageProps } from "gatsby";
import { graphql } from "gatsby";
import { getImage } from "gatsby-plugin-image";
import { BlogCard, SEO } from "../../components";
import Layout from "../../layouts/mainLayout";

type BlogPost = Queries.BlogListQuery["allMarkdownRemark"]["nodes"][number];

export default function Blog({ data }: PageProps<Queries.BlogListQuery>) {
	const now = new Date();
	const blogs = data.allMarkdownRemark.nodes
		.filter((post) => publishedAt(post) < now)
		.sort((a, b) => publishedAt(b).getTime() - publishedAt(a).getTime());

	return (
		<Layout>
			<div className="mx-auto flex min-h-[calc(100vh-36rem)] w-[80vw] max-w-[1360px] min-w-[320px] flex-col items-start justify-start gap-12 py-16">
				<h1 className="text-[3.25rem] leading-[3.25rem] font-medium">Blogs</h1>
				{blogs.map((post, index) => (
					<BlogCard key={post.frontmatter?.slug ?? index} {...toBlogCardProps(post, index)} />
				))}
			</div>
		</Layout>
	);
}

export const query = graphql`
  query BlogList {
    allMarkdownRemark(filter: { frontmatter: { kind: { eq: "blog" } } }) {
      nodes {
        frontmatter {
          title
          slug
          executiveSummary
          date
          featuredImage {
            childImageSharp {
              gatsbyImageData(width: 600)
            }
          }
        }
      }
    }
  }
`;

export const Head: HeadFC = () => <SEO title=" Blog" />;

function publishedAt(post: BlogPost) {
	return new Date(post.frontmatter?.date ?? "");
}

function toBlogCardProps(post: BlogPost, index: number) {
	const fm = post.frontmatter;
	return {
		date: fm?.date || "date",
		executiveSummary: fm?.executiveSummary || "description",
		image: getImage(fm?.featuredImage?.childImageSharp?.gatsbyImageData ?? null),
		reverse: index % 2 === 0,
		slug: fm?.slug || "slug",
		title: fm?.title || "title",
	};
}
