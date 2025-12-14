/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */


   images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",  //api danne naththam kochchara domains tiyanawada kiyala ee okkma allow karanna kiya thamai ** kiyanne
      },
    ],
  },

};

export default nextConfig;
