/** @type {import('next').NextConfig} */

const nextConfig = {
	swcMinify: true,
	images: {
		domains: [
			"yoshikitam.wpx.jp",
			"akitani-academy.vercel.app",
			"akitani-academy.jp",
		],
		formats: ["image/avif", "image/webp"],
	},
	reactStrictMode: true,
	env: {
		// lib/siteInfo.js の開塾年数計算の基準日（サーバー・ブラウザで同じ値にするためビルド時に固定）
		BUILD_TIME: new Date().toISOString(),
	},
	sassOptions: {
		prependData: '@import "styles/_V.scss";',
	},
	webpack(config) {
		config.module.rules.push({
			test: /\.svg$/,
			issuer: {
				and: [/\.(js|ts)x?$/],
			},
			use: ["@svgr/webpack"],
		});
		return config;
	},
	async redirects() {
		return [
			{
				source: "/about-us/",
				destination: "/",
				permanent: true,
			},
			{
				source: "/message/",
				destination: "/greeting",
				permanent: true,
			},
			{
				source: "/qanda/",
				destination: "/faq",
				permanent: true,
			},
			{
				source: "/about-us",
				destination: "/",
				permanent: true,
			},
			{
				source: "/course/",
				destination: "/course_and_classtype",
				permanent: true,
			},
			{
				source: "/course",
				destination: "/course_and_classtype",
				permanent: true,
			},
			{
				source: "/online",
				destination: "/course_and_classtype?classtype=online",
				permanent: true,
			},
			{
				source: "/arch-toeic",
				destination: "/course_and_classtype?course=toeic&classtype=private",
				permanent: true,
			},
			{
				source: "/eiken",
				destination:
					"/course_and_classtype?course=eikenn-pass&classtype=private",
				permanent: true,
			},
			{
				source: "/eiken-prefist",
				destination:
					"/course_and_classtype?course=eikenn-pass&classtype=private",
				permanent: true,
			},
			{
				source: "/access_denen",
				destination: "/access",
				permanent: true,
			},
			{
				source: "/access_tunashima",
				destination: "/access",
				permanent: true,
			},
			{
				source: "/environment/",
				destination: "/access",
				permanent: true,
			},
			{
				source: "/access_tunashima/",
				destination: "/access",
				permanent: true,
			},
			{
				source: "/access_tunashima/",
				destination: "/access",
				permanent: true,
			},
			{
				source: "/contact-confirm/",
				destination: "/contact",
				permanent: true,
			},
			{
				source: "/enrollment/",
				destination: "/contact",
				permanent: true,
			},
			{
				source: "/arch-eiken/",
				destination: "/experiences",
				permanent: true,
			},
			{
				source: "/arch-voice/",
				destination: "/experiences",
				permanent: true,
			},
			{
				source: "/arch-school/",
				destination: "/experiences",
				permanent: true,
			},
			{
				source: "/arch-toeic/",
				destination: "/experiences",
				permanent: true,
			},
			{
				source: "/arch-toefl/",
				destination: "/experiences",
				permanent: true,
			},
		];
	},
};

module.exports = nextConfig