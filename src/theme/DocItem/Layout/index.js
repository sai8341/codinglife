import React from 'react';
import Layout from '@theme-original/DocItem/Layout';

export default function LayoutWrapper(props) {
  const showPdfButton = !props.categoryGeneratedIndex;

  return (
    <>
      <div className="print-watermark">Coding Life</div>
      {showPdfButton && (
        <div className="download-pdf-container print-hide">
          <button 
            className="download-pdf-button" 
            onClick={() => window.print()}
            title="Download this page as PDF"
          >
            <svg viewBox="0 0 24 24">
              <path d="M19 12v7H5v-7H3v7c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-6 .67l2.59-2.58L17 11.5l-5 5-5-5 1.41-1.41L11 12.67V3h2v9.67z" />
            </svg>
            <span>Download PDF</span>
          </button>
        </div>
      )}
      <Layout {...props} />
    </>
  );
}
