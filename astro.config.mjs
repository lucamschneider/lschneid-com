// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
	fonts: [
		{
			provider: fontProviders.local(),
			name: "JetBrains Mono",
			cssVariable: "--font-mono",
			options: {
				variants: [
					{
						src: ["./src/assets/fonts/JetBrainsMono-Regular.woff2"],
						weight: "400",
						style: "normal",
					},
					{
						src: ["./src/assets/fonts/JetBrainsMono-Bold.woff2"],
						weight: "700",
						style: "normal",
					},
				],
			},
			fallbacks: ["monospace"],
		},
	],
});
