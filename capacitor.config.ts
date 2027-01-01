import type { CapacitorConfig } from "@capacitor/cli";

const appUrl = process.env.FAMILYFLOW_APP_URL;

const config: CapacitorConfig = {
  appId: "com.familyflow.app",
  appName: "FamilyFlow",
  webDir: "www",
  ...(appUrl
    ? {
        server: {
          url: appUrl,
          cleartext: false,
        },
      }
    : {}),
};

export default config;
