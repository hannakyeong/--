// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RecommendItem } from "./RecommendItem";

afterEach(cleanup);

const baseProps = {
  image: { src: "/thumb.png", alt: "썸네일" },
  name: "Game name",
};

describe("RecommendItem", () => {
  it("name과 이미지(alt)와 기본 Pick 뱃지를 렌더한다", () => {
    render(<RecommendItem {...baseProps} />);
    expect(screen.getByText("Game name")).toBeInTheDocument();
    expect(screen.getByAltText("썸네일")).toHaveAttribute("src", "/thumb.png");
    expect(screen.getByText("Pick")).toBeInTheDocument();
  });

  it("badgeType=recommend는 '추천' 뱃지를 렌더한다", () => {
    render(<RecommendItem {...baseProps} badgeType="recommend" />);
    expect(screen.getByText("추천")).toBeInTheDocument();
  });

  it("status prop을 data-status로 노출한다", () => {
    const { container } = render(
      <RecommendItem {...baseProps} status="hover" />,
    );
    const root = container.querySelector(".ui-recommend-item") as HTMLElement;
    expect(root).toHaveAttribute("data-status", "hover");
  });

  it("status 미지정 시 data-status 속성이 없다", () => {
    const { container } = render(<RecommendItem {...baseProps} />);
    const root = container.querySelector(".ui-recommend-item") as HTMLElement;
    expect(root.hasAttribute("data-status")).toBe(false);
  });

  it("button 요소로 렌더되고 onClick이 동작한다", () => {
    const onClick = vi.fn();
    render(<RecommendItem {...baseProps} onClick={onClick} />);
    const btn = screen.getByRole("button");
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("className은 ui-recommend-item과 함께 적용된다", () => {
    const { container } = render(
      <RecommendItem {...baseProps} className="extra" />,
    );
    const root = container.querySelector(".ui-recommend-item") as HTMLElement;
    expect(root.className).toContain("ui-recommend-item");
    expect(root.className).toContain("extra");
  });
});
