import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function WeddingInvitationStudio() {
  const [status, setStatus] = useState('Loading Wedding Invitation Studio…');
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    const addedHeadNodes = [];
    const addedScripts = [];
    const root = document.getElementById('legacy-app-root');
    const originalBodyClass = document.body.className;
    const originalBodyStyle = document.body.getAttribute('style');
    const originalLang = document.documentElement.lang;
    const originalTitle = document.title;

    const addHeadNode = (node) => {
      document.head.appendChild(node);
      addedHeadNodes.push(node);
      return node;
    };

    const loadScript = (oldScript) => new Promise((resolve, reject) => {
      const script = document.createElement('script');
      for (const attr of oldScript.attributes) {
        if (attr.name === 'src') continue;
        script.setAttribute(attr.name, attr.value);
      }
      if (oldScript.src) {
        script.src = oldScript.getAttribute('src');
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Could not load script: ${script.src}`));
        addHeadNode(script);
      } else {
        script.textContent = oldScript.textContent;
        addHeadNode(script);
        resolve();
      }
      addedScripts.push(script);
    });

    async function boot() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}legacy/index.html`, { cache: 'no-cache' });
        if (!response.ok) throw new Error(`Wedding app source returned HTTP ${response.status}`);
        const html = await response.text();
        const parsed = new DOMParser().parseFromString(html, 'text/html');
        if (cancelled) return;

        document.title = parsed.title || 'Wedding Invitation Studio';
        if (parsed.documentElement.lang) document.documentElement.lang = parsed.documentElement.lang;
        for (const attr of parsed.body.attributes) {
          if (attr.name === 'class') document.body.className = attr.value;
          else if (attr.name === 'style') document.body.setAttribute('style', attr.value);
          else if (attr.name.startsWith('data-')) document.body.setAttribute(attr.name, attr.value);
        }

        for (const link of parsed.head.querySelectorAll('link[rel="stylesheet"], link[rel="preconnect"], link[rel="dns-prefetch"]')) {
          const node = document.createElement('link');
          for (const attr of link.attributes) node.setAttribute(attr.name, attr.value);
          addHeadNode(node);
        }
        for (const style of parsed.head.querySelectorAll('style')) {
          const node = document.createElement('style');
          for (const attr of style.attributes) node.setAttribute(attr.name, attr.value);
          node.textContent = style.textContent;
          addHeadNode(node);
        }

        root.innerHTML = parsed.body.innerHTML;
        setStatus('Starting Wedding Invitation Studio…');

        for (const script of parsed.querySelectorAll('script')) {
          if (cancelled) return;
          const type = (script.getAttribute('type') || '').toLowerCase();
          if (type === 'application/ld+json' || type === 'application/json' || type === 'importmap') {
            const node = document.createElement('script');
            for (const attr of script.attributes) node.setAttribute(attr.name, attr.value);
            node.textContent = script.textContent;
            addHeadNode(node);
            continue;
          }
          await loadScript(script);
        }

        // The source is mounted into the same document, so signal readiness to legacy handlers.
        document.dispatchEvent(new Event('DOMContentLoaded', { bubbles: true }));
        window.dispatchEvent(new Event('load'));
        if (!cancelled) setStatus('');
      } catch (e) {
        console.error('Wedding Invitation Studio bootstrap failed:', e);
        if (!cancelled) {
          setError(String(e?.message || e));
          setStatus('');
        }
      }
    }

    boot();
    return () => {
      cancelled = true;
      for (const script of addedScripts) script.remove();
      for (const node of addedHeadNodes) node.remove();
      root.replaceChildren();
      document.body.className = originalBodyClass;
      if (originalBodyStyle === null) document.body.removeAttribute('style');
      else document.body.setAttribute('style', originalBodyStyle);
      document.documentElement.lang = originalLang;
      document.title = originalTitle;
    };
  }, []);

  return (
    <>
      <div id="legacy-app-root" />
      {status && <div className="boot-status" role="status">{status}</div>}
      {error && <div className="boot-error" role="alert"><strong>Wedding app could not start.</strong><p>{error}</p><p>Check that <code>public/legacy/index.html</code> was uploaded with the project.</p></div>}
    </>
  );
}

createRoot(document.getElementById('root')).render(<WeddingInvitationStudio />);
