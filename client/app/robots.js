import React from 'react'

function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/dashboard" },
    sitemap: "https://fastwireai.vercel.app/sitemap.xml",
  };
}

export default robots
