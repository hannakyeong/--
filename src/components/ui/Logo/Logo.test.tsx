// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { Logo } from "./Logo";

afterEach(() => {
  cleanup();
});

describe("Logo", () => {
  it("기본 alt 'NEXON'으로 렌더된다", () => {
    render(<Logo />);
    expect(screen.getByRole("img", { name: "NEXON" })).toBeDefined();
  });

  it("커스텀 alt가 전달되면 해당 값으로 렌더된다", () => {
    render(<Logo alt="Custom" />);
    const img = screen.getByRole("img", { name: "Custom" });
    expect(img.getAttribute("alt")).toBe("Custom");
  });

  it("src, width, height 속성이 올바르게 설정된다", () => {
    render(<Logo />);
    const img = screen.getByRole("img", { name: "NEXON" });
    expect(img.getAttribute("src")).toBe("/logo-nexon.png");
    expect(img.getAttribute("width")).toBe("100");
    expect(img.getAttribute("height")).toBe("24");
  });
});
