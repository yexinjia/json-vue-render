import { afterEach, describe, expect, it } from "vitest";
import { isProduction } from "./prod-guard";

describe("isProduction", () => {
  const env = process.env as Record<string, string | undefined>;
  const original = env.NODE_ENV;

  afterEach(() => {
    if (original === undefined) {
      delete env.NODE_ENV;
      return;
    }

    env.NODE_ENV = original;
  });

  it("returns false when NODE_ENV is not production", () => {
    env.NODE_ENV = "test";
    expect(isProduction()).toBe(false);
  });

  it("returns true when NODE_ENV is production", () => {
    env.NODE_ENV = "production";
    expect(isProduction()).toBe(true);
  });

  it("returns false when NODE_ENV is undefined", () => {
    delete env.NODE_ENV;
    expect(isProduction()).toBe(false);
  });
});
