// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.mdukes-wildestdreams.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.mdukes-wildestdreams.com/","title_tag":"Chronicles of Toxandria fantasy novels | Martin Dukes author","meta_description":"Explore the Chronicles of Toxandria, dragon stories and indie fantasy books by Martin Dukes, blending magical realism, mermaid fiction and gothic fantasy worlds."},{"page_url":"https://www.mdukes-wildestdreams.com/hearts-of-ice-and-stone","title_tag":"Gothic fantasy literary horror | Martin Dukes author","meta_description":"Hearts of Ice and Stone is a gothic fantasy literary horror set in Britannia’s Eastings district, where death is not final and forbidden powers carry a terrible price."},{"page_url":"https://www.mdukes-wildestdreams.com/about-3","title_tag":"Chronicles of Toxandria dragon stories | Martin Dukes","meta_description":"Discover the Chronicles of Toxandria, an epic fantasy novel series of four realms, dragon stories and magical realism by indie fantasy author Martin Dukes."},{"page_url":"https://www.mdukes-wildestdreams.com/map-downloads","title_tag":"Chronicles of Toxandria maps | Martin Dukes author","meta_description":"Download detailed maps of Toxandria, including Erenor and Eudora, to enrich your journey through Martin Dukes’ epic fantasy novels and dragon stories."},{"page_url":"https://www.mdukes-wildestdreams.com/team-4","title_tag":"Chronicles of Toxandria names | Martin Dukes author","meta_description":"Hear correct pronunciations of names from the Chronicles of Toxandria so you can enjoy Martin Dukes’ fantasy novels and dragon stories as the author intended."},{"page_url":"https://www.mdukes-wildestdreams.com/alex-trueman","title_tag":"Indie fantasy books series | Martin Dukes author","meta_description":"Follow the Alex Trueman Chronicles, indie fantasy books where an ordinary boy discovers powers, travels through time and faces destiny’s darkest challenges."},{"page_url":"https://www.mdukes-wildestdreams.com/blank-page-2","title_tag":"Magical realism poetry | Martin Dukes author","meta_description":"Read select poetry by Martin Dukes, blending hints of magical realism, gothic fantasy moods and literary horror themes from his wider fantasy fiction worlds."},{"page_url":"https://www.mdukes-wildestdreams.com/poetry-books","title_tag":"Fantasy novels and poetry | Martin Dukes author","meta_description":"Explore Martin Dukes’ fantasy novels, gothic fantasy tales and related poetry, from the Chronicles of Toxandria to other indie fantasy books."},{"page_url":"https://www.mdukes-wildestdreams.com/poetry-dreamcatcher","title_tag":"Dreamcatcher magical realism | Martin Dukes author","meta_description":"Discover Dreamcatcher by Martin Dukes, a poetic extension of his fantasy worlds, weaving elements of magical realism and gothic fantasy atmosphere."}],"keywords":["Chronicles of Toxandria","Martin Dukes author","fantasy novels","gothic fantasy","dragon stories","indie fantasy books","magical realism","mermaid fiction","Eastings district","literary horror"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": "https://www.mdukes-wildestdreams.com/#blog",
  "url": "https://www.mdukes-wildestdreams.com/",
  "name": "Martin Dukes - Wildest Dreams",
  "description": "The official site of fantasy author Martin Dukes, featuring the Chronicles of Toxandria, Hearts of Ice and Stone, Alex Trueman adventures, poetry, maps, and blog posts about dragons, mermaids, and more.",
  "publisher": {
    "@type": "Person",
    "name": "Martin Dukes"
  },
  "inLanguage": "en-GB",
  "image": [
    "https://static.wixstatic.com/media/64de57_3aa26b8eed1b46eebb92842eb7cbdb20~mv2.png/v1/fill/w_935,h_480,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/64de57_3aa26b8eed1b46eebb92842eb7cbdb20~mv2.png"
  ],
  "blogPost": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.mdukes-wildestdreams.com/#post-on-fell-dark-wings",
      "mainEntityOfPage": "https://www.mdukes-wildestdreams.com/",
      "headline": "Here comes On Fell Dark Wings",
      "name": "Here comes On Fell Dark Wings",
      "description": "On Fell Dark Wings is the latest episode in the Chronicles of Toxandria, set 3000 years before When Dragons Dream as a prequel introducing the dragon Zaran-Gaddin and a new cycle of four books in a magic-rich age.",
      "author": {
        "@type": "Person",
        "name": "martindukes"
      },
      "publisher": {
        "@type": "Person",
        "name": "Martin Dukes"
      },
      "datePublished": "2025-06-24",
      "dateModified": "2025-06-24",
      "image": [
        "https://static.wixstatic.com/media/64de57_3aa26b8eed1b46eebb92842eb7cbdb20~mv2.png/v1/fill/w_940,h_411,fp_0.50_0.50,q_95,enc_avif,quality_auto/64de57_3aa26b8eed1b46eebb92842eb7cbdb20~mv2.webp"
      ]
    },
    {
      "@type": "BlogPosting",
      "@id": "https://www.mdukes-wildestdreams.com/#post-when-dragons-dream",
      "mainEntityOfPage": "https://www.mdukes-wildestdreams.com/",
      "headline": "When Dragons Dream",
      "name": "When Dragons Dream",
      "description": "A fantasy story for dragon lovers, part of the Chronicles of Toxandria, exploring the enduring appeal of dragons in literature.",
      "author": {
        "@type": "Person",
        "name": "martindukes"
      },
      "publisher": {
        "@type": "Person",
        "name": "Martin Dukes"
      },
      "datePublished": "2025-06-23",
      "dateModified": "2025-06-23",
      "image": [
        "https://static.wixstatic.com/media/64de57_11f384f554c04b27890beeb5835d010d~mv2.jpg/v1/fill/w_940,h_411,fp_0.50_0.50,q_90,enc_avif,quality_auto/64de57_11f384f554c04b27890beeb5835d010d~mv2.webp"
      ]
    },
    {
      "@type": "BlogPosting",
      "@id": "https://www.mdukes-wildestdreams.com/#post-mermaids",
      "mainEntityOfPage": "https://www.mdukes-wildestdreams.com/",
      "headline": "I take the plunge with my first book about mermaids",
      "name": "I take the plunge with my first book about mermaids",
      "description": "After writing two dragon books, Martin Dukes ventures into a new fantasy subject area: mermaids and mermen, exploring a lifelong fascination from childhood reading.",
      "author": {
        "@type": "Person",
        "name": "martindukes"
      },
      "publisher": {
        "@type": "Person",
        "name": "Martin Dukes"
      },
      "datePublished": "2025-03-09",
      "dateModified": "2025-03-09",
      "image": [
        "https://static.wixstatic.com/media/64de57_943dabf868fc4c8186d3dadb1d7704ac~mv2.jpg/v1/fill/w_940,h_411,fp_0.50_0.50,q_90,enc_avif,quality_auto/64de57_943dabf868fc4c8186d3dadb1d7704ac~mv2.webp"
      ]
    }
  ],
  "potentialAction": {
    "@type": "SubscribeAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://www.mdukes-wildestdreams.com/",
      "actionPlatform": [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform"
      ]
    }
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
