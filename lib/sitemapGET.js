import fs from "fs";
import { join } from "path";
import { wpJson } from "./wpJson";

export function sitemapsListGET() {
	const docsDirectory = join(process.cwd(), "pages", "sitemaps");
	return fs
		.readdirSync(docsDirectory, { withFileTypes: true })
		.map(({ name }) => name.slice(0, -3))
		.filter((item) => item.match(/index.xml/) == null);
}

export async function getExperiences() {
	const rest_url =
		"https://yoshikitam.wpx.jp/akitani/wp-json/wp/v2/results?per_page=100&_fields=id,date,title";

	const res = await fetch(rest_url);
	const totalpages = await res.headers.get("x-wp-totalpages");
	var posts = await wpJson(res);

	for (let i = 1; i <= totalpages; i++) {
		let resData = await fetch(rest_url + "&page=" + i);
		let postsData = await wpJson(resData);
		posts = posts.concat(postsData);
	}

	posts = posts.filter(item => item.title !== "");

	return posts;
}

export async function getPages() {
	const rest_url =
		"https://yoshikitam.wpx.jp/akitani/wp-json/wp/v2/pages?per_page=100&_fields=slug,dateSitemap";

	const res = await fetch(rest_url);
	var posts = await wpJson(res);

	return posts;
}

export async function getCourseData() {
	let res = await fetch(
		"https://yoshikitam.wpx.jp/akitani/wp-json/wp/v2/course?per_page=100"
	).then(wpJson);
	res = res.reverse();
	return res;
}
export async function getClasstypeData() {
	let res = await fetch(
		"https://yoshikitam.wpx.jp/akitani/wp-json/wp/v2/class_type?per_page=100&"
	).then(wpJson);
	res = res.reverse();
	return res;
}