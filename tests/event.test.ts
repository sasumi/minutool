import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("event", () => {
    beforeEach(() => {
        vi.resetModules();
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("缺少 EventTarget / CustomEvent（小程序运行时）时仍可订阅与分发事件", async () => {
        vi.stubGlobal("EventTarget", undefined);
        vi.stubGlobal("CustomEvent", undefined);

        const { onEvent, dispatchEvent } = await import("../src/event");

        const received: unknown[] = [];
        const off = onEvent("demo", (e) => received.push((e as CustomEvent).detail));

        dispatchEvent("demo", { a: 1 });
        dispatchEvent("demo", { a: 2 });
        off();
        dispatchEvent("demo", { a: 3 });

        expect(received).toEqual([{ a: 1 }, { a: 2 }]);
    });

    it("支持 Symbol 事件名，并可通过 onEvents 的统一返回值取消订阅", async () => {
        const { onEvents, dispatchEvent } = await import("../src/event");

        const key = Symbol("demo");
        const received: unknown[] = [];
        const handler = (e: Event) => received.push((e as CustomEvent).detail);
        const off = onEvents([key, "plain"], handler);

        dispatchEvent(key, "symbol");
        dispatchEvent("plain", "string");
        off();
        dispatchEvent(key, "ignored");

        expect(received).toEqual(["symbol", "string"]);
    });
});
