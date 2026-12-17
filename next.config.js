/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/davkfrmah/**" },
      { protocol: "https", hostname: "img.icons8.com" },
    ],
  },
  // assetPrefix: 'https://akilesh.lamento.in/',
  basePath: '',
  // assetPrefix: '/',
  async redirects() {
    return [
      {
        source: '/works',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/blog',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blog/:path*',
        destination: '/blogs/:path*',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/docs/:path*",
          destination: "https://docs.lamento.in/:path*",
        },
        // Blog is served by Lamento, mounted at /blogs via its /_mount marker.
        { source: "/blogs", destination: "https://akilesh.lamento.in/_mount/blogs/" },
        { source: "/blogs/", destination: "https://akilesh.lamento.in/_mount/blogs/" },
        { source: "/blogs/:path*", destination: "https://akilesh.lamento.in/_mount/blogs/:path*" },
      ],
    };
  },
    // rewrites: async () => [
  //   {
  //     source: "/limeblog/:subdir*",
  //     destination: "https://blog.akilesh.in/:subdir*",
  //   },
  //   { source: "/(.*)", destination: "/" },
  //   {
  //     source: "/api/:path*",
  //     has: [
  //       {
  //         type: "header",
  //         key: "Access-Control-Allow-Origin",
  //       },
  //     ],
  //     destination: "http://localhost:3000/api/:path*",
  //   },
  // ],
};

module.exports = nextConfig;
