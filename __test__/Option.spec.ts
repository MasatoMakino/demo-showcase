import { describe, expect, it } from "vite-plus/test";
import { initOptions } from "../src/Option.js";

describe("initOptions", () => {
  it("should return default values", () => {
    const option = initOptions();
    expect(option.prefix).toBe("demo");
    expect(option.srcDir).toBe("./demoSrc");
    expect(option.distDir).toBe("./docs/demo");
    expect(option.body).toBe("");
    expect(option.style).toBe("");
  });
});
