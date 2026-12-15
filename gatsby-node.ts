import path from "node:path";
import type { CreateWebpackConfigArgs } from "gatsby";

export const onCreateWebpackConfig = ({ actions }: CreateWebpackConfigArgs): void => {
	actions.setWebpackConfig({
		resolve: {
			alias: {
				// biome-ignore lint/correctness/noGlobalDirnameFilename: Gatsby compiles gatsby-node.ts to CommonJS, where import.meta.dirname is undefined.
				"@": path.resolve(__dirname, "src"),
			},
		},
	});
};
