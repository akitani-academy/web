/**
 * WordPress REST API のレスポンスを JSON として読み込む。
 *
 * WP 側（Code Snippets 等）で PHP の Warning / Notice が発生すると、
 * display_errors が有効な環境ではエラーメッセージ（"<br /><b>Warning</b>: ..."）が
 * JSON 本体の前に出力され、res.json() が失敗してビルドが止まる。
 * 先頭に混入した出力を取り除いてから JSON.parse する。
 *
 * @param {Response} res fetch のレスポンス
 */
export async function wpJson(res) {
	const text = await res.text();
	try {
		return JSON.parse(text);
	} catch (e) {
		const start = text.search(/^[\[{]/m);
		if (start > 0) {
			const leading = text.slice(0, start);
			console.warn(
				`[wpJson] ${res.url} のレスポンス先頭に JSON 以外の出力が含まれていたため除去しました:\n` +
					leading.replace(/<[^>]*>/g, "").trim().slice(0, 500),
			);
			return JSON.parse(text.slice(start));
		}
		throw new Error(
			`[wpJson] ${res.url} のレスポンスを JSON として解析できません (status ${res.status}): ` +
				text.replace(/<[^>]*>/g, "").trim().slice(0, 300),
		);
	}
}
