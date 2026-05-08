import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      {
        source: "/lab-tests",
        destination: "/jodhpur/lab-tests-jodhpur",
        permanent: true,
      },
      {
        source: "/pregnancy-care-at-home",
        destination: "/jodhpur/home-nursing-services",
        permanent: true,
      },
      {
        source: "/urostomy-care-at-home",
        destination: "/jodhpur/wound-care-jodhpur",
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
