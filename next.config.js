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

/**
 * WordPress 管理画面「共通」で設定した英検1級合格累計を取得する（Code Snippets で追加した API）。
 * 取得できない場合は null を返し、lib/siteInfo.js の予備の値でビルドを続ける。
 */
const WP_COMMON_API = "https://yoshikitam.wpx.jp/akitani/wp-json/akitani/v1/common";

async function fetchEiken1Total() {
	try {
		const res = await fetch(WP_COMMON_API, { signal: AbortSignal.timeout(10000) });
		const text = await res.text();
		// WP の PHP 警告が先頭に混ざっても読めるよう、JSON 部分だけを取り出す（lib/wpJson.js と同じ考え方）
		const json = JSON.parse(text.slice(Math.max(0, text.search(/^\{/m))));
		const total = Number(json.eiken1_total);
		if (!res.ok || !Number.isInteger(total) || total <= 0) {
			throw new Error(`不正な値 (status ${res.status}): ${text.slice(0, 200)}`);
		}
		return total;
	} catch (e) {
		console.warn(`[next.config] 英検1級合格累計を WordPress から取得できませんでした。予備の値を使います: ${e.message}`);
		return null;
	}
}

module.exports = async () => {
	const eiken1Total = await fetchEiken1Total();
	return {
		...nextConfig,
		env: {
			...nextConfig.env,
			// 取得できたときだけ渡す（未設定なら lib/siteInfo.js の予備の値になる）
			...(eiken1Total ? { EIKEN1_TOTAL: String(eiken1Total) } : {}),
		},
	};
};