import type { NextConfig } from "next";

type RemotePattern = NonNullable<NonNullable<NextConfig["images"]>["remotePatterns"]>[number];

// Images are served from NEXT_PUBLIC_IMAGE_BASE_URL (the backend's /uploads folder);
// the old CloudFront host stays allowed so cached pages keep working during the switch.
const imageHosts: RemotePattern[] = [
  { protocol: "https", hostname: "dpd52zzi6t5tf.cloudfront.net" },
];

try {
  const url = new URL(process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "");
  imageHosts.push({
    protocol: url.protocol === "http:" ? "http" : "https",
    hostname: url.hostname,
    ...(url.port ? { port: url.port } : {}),
  });
} catch {
  // NEXT_PUBLIC_IMAGE_BASE_URL not set or not a full URL
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: imageHosts,
  },
};

export default nextConfig;
