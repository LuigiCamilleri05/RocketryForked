// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['cdn.sanity.io'],
    unoptimized: true,
    /* config options here */
  }
};

module.exports = nextConfig;