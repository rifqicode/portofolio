import '../styles/globals.css';

import Head from 'next/head';
import Script from 'next/script';
import '@fortawesome/fontawesome-free/css/all.min.css';

import site from '../assets/data/site.json';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Rifqi - Senior Backend Engineer</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="description" content="Modern portfolio of Muhammad Rifqi, senior backend engineer." />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </Head>
      {process.env.NODE_ENV === 'production' && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${site.gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${site.gaMeasurementId}');
            `}
          </Script>
        </>
      )}
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
