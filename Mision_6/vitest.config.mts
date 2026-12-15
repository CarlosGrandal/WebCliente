import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.tsx"],
    include: ["tests/**/*.test.{ts,tsx}"],
    restoreMocks: true,
    clearMocks: true,
    coverage: {
      provider: "v8",
      include: [
        "lib/games.ts",
        "components/games/catalog-explorer.tsx",
        "components/games/favorites-provider.tsx",
        "components/games/favorite-button.tsx",
      ],
      reporter: ["text", "html"],
    },
  },
});
