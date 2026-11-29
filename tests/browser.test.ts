import { afterEach, describe, expect, it, vi } from "vitest";

describe("browser", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        vi.resetModules();
    });

    it("没有 window（小程序运行时）时 SCREEN_DPI 按 1 倍计算而不报错", async () => {
        vi.stubGlobal("window", undefined);

        const { COMMON_DPI, SCREEN_DPI } = await import("../src/browser");

        expect(SCREEN_DPI).toBe(COMMON_DPI);
    });
});
