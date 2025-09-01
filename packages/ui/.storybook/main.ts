import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.stories.@(ts|tsx)", "../src/**/*.mdx"], // ✅ correct relative path
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
};
export default config;
