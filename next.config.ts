import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

const PRIVATE_IPV4_PREFIX = /^(?:10\.|172\.(?:1[6-9]|2[0-9]|3[01])\.|192\.168\.)/;

function getLocalDevOrigins() {
  return Object.values(networkInterfaces())
    .flatMap((addresses) => addresses ?? [])
    .filter(
      ({ address, family, internal }) =>
        family === "IPv4" && !internal && PRIVATE_IPV4_PREFIX.test(address),
    )
    .map(({ address }) => address);
}

const nextConfig: NextConfig = {
  allowedDevOrigins:
    process.env.NODE_ENV === "development" ? getLocalDevOrigins() : [],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
