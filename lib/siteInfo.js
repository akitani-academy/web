/**
 * サイト全体で共通して使う数値。
 * 参照している全ページ（title / description / 本文 / 画像上の数字）に反映される。
 */

/**
 * 英検1級合格累計（人）。
 *
 * 値は WordPress 管理画面の「共通」で設定する。
 * next.config.js がビルド時に WordPress（/wp-json/akitani/v1/common）から取得し、env.EIKEN1_TOTAL として渡す。
 * WordPress 側の本文中の {{1級累計}} も、同じ値に WordPress 側（Code Snippets）で置き換えられる。
 *
 * 取得できなかった場合のみ、下の予備の値を使う。
 */
const EIKEN1_TOTAL_FALLBACK = 191;
export const EIKEN1_TOTAL =
	Number(process.env.EIKEN1_TOTAL) || EIKEN1_TOTAL_FALLBACK;

/** 開塾年月（1987年4月） */
export const FOUNDED_YEAR = 1987;
export const FOUNDED_MONTH = 4;

/**
 * 開塾からの経過年数（例：「開塾39年」の 39）。
 * 日本時間で開塾月（4月）を迎えた時点で +1 する。
 *
 * 基準日はビルド日時（next.config.js の env.BUILD_TIME）。
 * サーバー側の生成時とブラウザ側で同じ値になるよう、閲覧時の日時ではなくビルド日時を使う。
 * そのため数値が切り替わるのは、4月以降に最初にビルド（デプロイ）されたタイミング。
 */
function calcYearsSinceFounding() {
	const base = process.env.BUILD_TIME
		? new Date(process.env.BUILD_TIME)
		: new Date();
	const jst = new Date(base.getTime() + 9 * 60 * 60 * 1000);
	const year = jst.getUTCFullYear();
	const month = jst.getUTCMonth() + 1;
	return year - FOUNDED_YEAR - (month < FOUNDED_MONTH ? 1 : 0);
}

export const YEARS_SINCE_FOUNDING = calcYearsSinceFounding();
