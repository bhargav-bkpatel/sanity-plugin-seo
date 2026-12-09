import { defineConfig } from "@sanity/pkg-utils";

export default defineConfig({
  dist: "dist",
  tsconfig: "tsconfig.json",
  sideEffects: false,

  tsdoc: {
    rules: {
      "ae-forgotten-export": "off",
      "ae-incompatible-release-tags": "off",
      "ae-internal-missing-underscore": "off",
      "ae-missing-release-tag": "off",
    },
  },
});
