import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.nitroai.privatechat",
  appName: "NitroAI",
  webDir: ".output/public",
  server: {
    url: "https://nitro-private-chat.lovable.app",
  },
};

export default config;
