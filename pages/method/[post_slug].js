import { wpJson } from "lib/wpJson";
import { useRouter } from "next/router";

import { loadDefaultJapaneseParser } from "budoux";
const parser = loadDefaultJapaneseParser();

import Header from "components/header";
import Footer from "components/footer";
import Nav from "components/nav";
import Head from "components/head";
import List from "components/widget/LinkList";
import Contact from "components/widget/Contact";
import ContactButton from "components/ContactButton/ContactButton";
import TopSlideshow from "components/TopSlideshow/TopSlideshow";

import css_index from "styles/index.module.scss";
import css_contact from "styles/contact.module.scss";
import classNames from "classnames";
import { EIKEN1_TOTAL, YEARS_SINCE_FOUNDING } from "lib/siteInfo";

export default function Page({ post }) {
    const router = useRouter();
    return (
        <>
            <Head
                url={router.asPath}
                title={"英語専門塾の" + post.title}
                breadcrumb={[
                    ["トップページ", ""],
                    ["合格への授業方針", "/method"],
                    [post.title, router.asPath],
                ]}
            />

            <Header />
            <TopSlideshow />

            <main className="marginTop0">
                <section>
                    <h2
                        id="content"
                        data-subTitle="秋谷光子アカデミィの"
                        className={classNames("h2", "marginTop0")}
                    >
                        合格への授業方針
                    </h2>
                    <p>
                        秋谷光子アカデミィは英語専門塾として開塾{YEARS_SINCE_FOUNDING}年、英検1級合格累計{EIKEN1_TOTAL}人、東大を始め早慶・上智大など第一志望校に9割以上合格しました。圧倒的な実績をもとにノウハウを合格のHowToとして公開しています。
                    </p>
                    <List data={[["その他の合格対策を見る", "/method"]]} />

                    <article
                        className={classNames(css_index.card, css_index.bg)}
                    >
                        <h1>
                            <small>英語専門塾の</small>
                            {post.title}
                        </h1>
                        <div
                            dangerouslySetInnerHTML={{
                                __html: parser.translateHTMLString(
                                    post.content,
                                ),
                            }}
                        />
                    </article>
                    <aside className={css_contact.contact}>
                        <Contact short="true" />
                    </aside>
                </section>
                <Nav />
            </main>
            <Footer />
            <ContactButton />
        </>
    );
}

export async function getStaticPaths() {
    const res = await fetch(
        "https://yoshikitam.wpx.jp/akitani/wp-json/wp/v2/posts?per_page=100",
    );
    const posts = await wpJson(res);

    const paths = posts.map((post) => ({
        params: { post_slug: post.slug },
    }));

    return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
    const post = await fetch(
        "https://yoshikitam.wpx.jp/akitani/wp-json/wp/v2/posts?slug=" +
            params.post_slug,
    ).then(wpJson);

    return { props: { post: post[0] } };
}
