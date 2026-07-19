import React from 'react';
import Paginator from '@theme-original/DocItem/Paginator';

export default function PaginatorWrapper(props) {
  return (
    <>
      <Paginator {...props} />
      <div className="custom-bottom-footer" style={{
        marginTop: '2rem',
        paddingTop: '1.5rem',
        borderTop: '1px solid var(--ifm-color-emphasis-200)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        color: 'var(--ifm-color-emphasis-600)',
        fontSize: '0.9rem',
        fontWeight: '500'
      }}>
        <a href="mailto:codinglife36@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>Queries: codinglife36@gmail.com</a>
        <div>2026 Coding Life. All rights reserved.</div>
      </div>
    </>
  );
}
