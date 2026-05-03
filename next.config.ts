import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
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
    ],
  },
};

export default nextConfig;
