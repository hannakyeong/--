// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { Banner } from "./Banner";

const DEFAULT_ALT =
  "마비노기 모바일 달밤의 늑대인간 카카오톡 이모티콘 신규출시";

afterEach(() => {
  cleanup();
});

describe("Banner", () => {
  it("기본 alt로 렌더된다", () => {
    render(<Banner />);
    expect(screen.getByRole("img", { name: DEFAULT_ALT })).toBeDefined();
  });

  it("커스텀 alt가 전달되면 해당 값으로 렌더된다", () => {
    render(<Banner alt="Custom" />);
    const img = screen.getByRole("img", { name: "Custom" });
    expect(img.getAttribute("alt")).toBe("Custom");
  });

  it("src 속성이 올바르게 설정된다", () => {
    render(<Banner />);
    const img = screen.getByRole("img", { name: DEFAULT_ALT });
    expect(img.getAttribute("src")).toBe("/banner-mabinogi-wolfman.png");
  });
});
