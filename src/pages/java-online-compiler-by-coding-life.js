import React from 'react';
import Layout from '@theme/Layout';
import JavaPlayground from '@site/src/components/JavaPlayground';
import Head from '@docusaurus/Head';

export default function JavaPractice() {
  return (
    <Layout
      title="Java Practice - Online Compiler"
      description="Practice Java online with our interactive editor and compiler."
      noFooter={true} // Hide footer for full screen IDE experience
    >
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Coding Life - Online Java Compiler",
            "url": "https://codinglife.in/java-online-compiler-by-coding-life",
            "applicationCategory": "DeveloperApplication",
            "operatingSystem": "All",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "description": "Free interactive online Java compiler and playground. Write, compile, debug, and run Java code directly in your browser."
          })}
        </script>
        <style>{`
          /* Override Docusaurus default padding on the main wrapper for this page */
          .main-wrapper {
            display: flex;
            flex-direction: column;
            padding: 0 !important;
            margin: 0 !important;
            max-width: 100% !important;
          }
        `}</style>
      </Head>
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#1e1e1e' }}>
        <JavaPlayground />
      </main>
    </Layout>
  );
}
