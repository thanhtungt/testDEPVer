import { Seo } from "@/components/common";
import Header from "@/components/header/Header";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { SessionProvider as NextAuthSessionProvider } from "next-auth/react";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <NextAuthSessionProvider session={pageProps.session}>
      <Seo
        data={{
          title: "Mbi-NextJs",
          description: "Mbi-NextJs",
          url: "https://mbi-nextjs.vercel.app/reports",
        }}
      ></Seo>
      {!pageProps.hideHeader && <Header />}
      <Component {...pageProps} />
    </NextAuthSessionProvider>
  );
}
