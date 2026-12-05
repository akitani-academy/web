import { EIKEN1_TOTAL } from "lib/siteInfo";

import css from "./Eiken1Badge.module.scss";

/**
 * 「英検1級合格 累計 ◯◯◯ 名」のバッジ。
 *
 * 月桂樹・リボンは画像（数字部分を抜いた *_base.png）、
 * 「累計 ◯◯◯ 名」は画像の上に重ねた SVG テキストで描画する。
 * 数値は lib/siteInfo.js の EIKEN1_TOTAL を参照するため、画像の差し替えは不要。
 *
 * SVG の viewBox は元画像のピクセルサイズに合わせているので、
 * 画像がどのサイズで表示されても文字の位置・大きさが追従する。
 */

type Layout = {
	width: number;
	height: number;
	/** 「累計」（縦2文字） */
	ruikei: { x: number; y1: number; y2: number; size: number };
	/** 数字 */
	num: { x: number; y: number; size: number };
	/** 「名」 */
	mei: { x: number; y: number; size: number };
};

const LAYOUTS: Record<string, Layout> = {
	// /img/top/{pc,sp}/success_01_base.png（885x302、PC/SP 共通）
	success: {
		width: 885,
		height: 302,
		ruikei: { x: 225, y1: 173.7, y2: 237.7, size: 60 },
		num: { x: 457.5, y: 239, size: 171 },
		mei: { x: 667, y: 242, size: 79 },
	},
	// /img/top/pc/section08_item01_base.png（1090x191）
	achievementPc: {
		width: 1090,
		height: 191,
		ruikei: { x: 149.5, y1: 112, y2: 157.5, size: 38 },
		num: { x: 276.5, y: 155.5, size: 111 },
		mei: { x: 407.5, y: 153.5, size: 51.5 },
	},
	// /img/top/sp/section08_item01_base.png（1380x252）
	achievementSp: {
		width: 1380,
		height: 252,
		ruikei: { x: 189, y1: 146, y2: 204.5, size: 51 },
		num: { x: 352.5, y: 207, size: 148 },
		mei: { x: 516, y: 207, size: 67 },
	},
};

function Overlay({ layout, className }: { layout: Layout; className?: string }) {
	const { width, height, ruikei, num, mei } = layout;
	return (
		<svg
			className={className ? `${css.overlay} ${className}` : css.overlay}
			viewBox={`0 0 ${width} ${height}`}
			aria-hidden="true"
		>
			<text x={ruikei.x} y={ruikei.y1} fontSize={ruikei.size}>
				累
			</text>
			<text x={ruikei.x} y={ruikei.y2} fontSize={ruikei.size}>
				計
			</text>
			<text x={num.x} y={num.y} fontSize={num.size} className={css.num}>
				{EIKEN1_TOTAL}
			</text>
			<text x={mei.x} y={mei.y} fontSize={mei.size}>
				名
			</text>
		</svg>
	);
}

type Props = {
	/**
	 * success     : 「英検1級合格 累計◯名」のみ（success_01）
	 * achievement : 右側に「東大・早慶・上智大など第一志望校に9割以上合格」付き（section08_item01）
	 */
	variant: "success" | "achievement";
};

export default function Eiken1Badge({ variant }: Props) {
	if (variant === "achievement") {
		return (
			<span className={css.badge}>
				<picture>
					<source
						srcSet="/img/top/sp/section08_item01_base.png"
						media="(max-width: 600px)"
					/>
					<img
						src="/img/top/pc/section08_item01_base.png"
						alt={`英検1級合格 累計${EIKEN1_TOTAL}名 東大・早慶・上智大など第一志望校に9割以上合格`}
					/>
				</picture>
				<Overlay layout={LAYOUTS.achievementPc} className={css.pcOnly} />
				<Overlay layout={LAYOUTS.achievementSp} className={css.spOnly} />
			</span>
		);
	}

	return (
		<span className={css.badge}>
			<picture>
				<source
					srcSet="/img/top/sp/success_01_base.png"
					media="(max-width: 600px)"
				/>
				<img
					src="/img/top/pc/success_01_base.png"
					alt={`英検1級合格 累計 ${EIKEN1_TOTAL}名`}
				/>
			</picture>
			<Overlay layout={LAYOUTS.success} />
		</span>
	);
}
