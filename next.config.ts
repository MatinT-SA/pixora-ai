import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

const nextConfig: NextConfig = {
    /* config options here */
};

export default withSentryConfig(nextConfig, {
    org: "matin-4k",
    project: "pixora-ai",
    authToken: process.env.SENTRY_AUTH_TOKEN,
    silent: !process.env.CI,
});
