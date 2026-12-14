import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/medikold-2.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/Gemini_Generated_Image_5m3ys5m3ys5m3ys5.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.medikold.com" }],
        destination: "https://medikold.com/:path*",
        permanent: true,
      },
      {
        source: "/lab-tests",
        destination: "/jodhpur/lab-tests-jodhpur",
        permanent: true,
      },
      {
        source: "/x-ray-at-home",
        destination: "/jodhpur/x-ray-at-home-jodhpur",
        permanent: true,
      },
      {
        source: "/service/x-ray-at-home",
        destination: "/jodhpur/x-ray-at-home-jodhpur",
        permanent: true,
      },
      {
        source: "/pregnancy-care-at-home",
        destination: "/jodhpur/home-nursing-services",
        permanent: true,
      },
      {
        source: "/jodhpur/package/:path*",
        destination: "/jodhpur/lab-tests-jodhpur",
        permanent: true,
      },
      {
        source: "/service/nursing-home-care",
        destination: "/jodhpur/home-nursing-services",
        permanent: true,
      },
      {
        source: "/service/doctor-home-visit",
        destination: "/jodhpur/doctor-at-home",
        permanent: true,
      },
      {
        source: "/service/ecg-at-home",
        destination: "/jodhpur/ecg-at-home",
        permanent: true,
      },
      {
        source: "/service/pharmacy-services",
        destination: "/jodhpur/online-pharmacy",
        permanent: true,
      },
      {
        source: "/service/lab-services",
        destination: "/jodhpur/lab-tests-jodhpur",
        permanent: true,
      },
      {
        source: "/service/rehabilitation",
        destination: "/jodhpur/physiotherapy-jodhpur",
        permanent: true,
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'etimg.etb2bimg.com' },
      { protocol: 'https', hostname: 'emaaesthetics.com' },
      { protocol: 'https', hostname: 'www.btlnet.com' },
      { protocol: 'https', hostname: 'encrypted-tbn0.gstatic.com' },
      { protocol: 'https', hostname: 'exosome-rna.com' },
      { protocol: 'https', hostname: 'endlessbeauty.clinic' },
      { protocol: 'https', hostname: 'bodybybtl.com' },
      { protocol: 'https', hostname: 'www.btlnet.co.in' },
      { protocol: 'https', hostname: 'blogger.googleusercontent.com' },
      { protocol: 'https', hostname: 'laboderm-skin.com' },
      { protocol: 'https', hostname: 'assets.cntraveller.in' },
      { protocol: 'https', hostname: 'media.istockphoto.com' },
      { protocol: 'https', hostname: 'img.freepik.com' },
      { protocol: 'https', hostname: 'buyhbot.com.au' },
      { protocol: 'https', hostname: 'www.hpotech.com' },
      { protocol: 'https', hostname: 'static.wixstatic.com' },
      { protocol: 'https', hostname: 'www.theicebath.co' },
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
};

export default nextConfig;

import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());

