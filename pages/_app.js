import { useEffect } from "react";
import { useRouter } from "next/router";
import { mutate } from "swr";
import "the-new-css-reset/css/reset.css";
// import "../styles/globals.scss";

import Script from "next/script";

export default function MyApp({ Component, pageProps }) {
    const getLayout = Component.getLayout || ((page) => page);
    const router = useRouter();

    // ページを移動するときは、ハンバーガーメニュー（ヘッダー・ナビ共通の "state"）を必ず閉じる。
    // 開いたまま別のページ（例：メニューから LP）に移動すると、移動先でメニューが開いて表示されるため。
    useEffect(() => {
        const closeMenu = () => {
            window.count = false;
            mutate("state");
        };
        router.events.on("routeChangeStart", closeMenu);
        return () => router.events.off("routeChangeStart", closeMenu);
    }, [router.events]);

    require("../styles/globals.scss");

    if (router.pathname === "/lp") {
        require("../styles/lp_globals.scss");
    }

    if (router.pathname === "/lp-new-junior-high-school") {
        require("../styles/lp-new-junior-high-school_globals.scss");
    }

    return getLayout(
        <>
            <Script
                src="https://www.googletagmanager.com/gtag/js?id=G-NWLCNYE48X&id=UA-222170888-1"
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`
				window.dataLayer = window.dataLayer || [];
				function gtag(){window.dataLayer.push(arguments);}
				gtag('js', new Date());
				gtag('config', 'G-NWLCNYE48X');
				gtag('config', 'UA-222170888-1');

				(function(c,l,a,r,i,t,y){
					c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
					t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
					y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
				})(window, document, "clarity", "script", "gukjpuvvus");
				`}
            </Script>
            <Component {...pageProps} />
        </>,
    );
}
