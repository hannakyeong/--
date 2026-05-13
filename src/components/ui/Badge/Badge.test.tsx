// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Badge } from "./Badge";

afterEach(cleanup);

describe("Badge", () => {
  it("recommend type 기본 텍스트는 '추천'", () => {
    render(<Badge type="recommend" />);
    expect(screen.getByText("추천")).toBeInTheDocument();
  });

  it("pick type 기본 텍스트는 'Pick'", () => {
    render(<Badge type="pick" />);
    expect(screen.getByText("Pick")).toBeInTheDocument();
  });

  it("update type 기본 텍스트는 'Update'", () => {
    render(<Badge type="update" />);
    expect(screen.getByText("Update")).toBeInTheDocument();
  });

  it("update type의 data-type 속성", () => {
    render(<Badge type="update" />);
    expect(screen.getByText("Update")).toHaveAttribute("data-type", "update");
  });

  it("children으로 텍스트 오버라이드", () => {
    render(<Badge type="recommend">NEW</Badge>);
    expect(screen.getByText("NEW")).toBeInTheDocument();
    expect(screen.queryByText("추천")).not.toBeInTheDocument();
  });

  it("data-type 속성이 type prop을 반영", () => {
    const { rerender } = render(<Badge type="recommend" />);
    expect(screen.getByText("추천")).toHaveAttribute("data-type", "recommend");
    rerender(<Badge type="pick" />);
    expect(screen.getByText("Pick")).toHaveAttribute("data-type", "pick");
  });

  it("className은 ui-badge와 함께 적용", () => {
    render(
      <Badge type="recommend" className="extra">
        X
      </Badge>,
    );
    const el = screen.getByText("X");
    expect(el.className).toContain("ui-badge");
    expect(el.className).toContain("extra");
  });

  it("HTML 추가 속성 전달", () => {
    render(
      <Badge type="recommend" data-testid="b" title="hint">
        X
      </Badge>,
    );
    const el = screen.getByTestId("b");
    expect(el).toHaveAttribute("title", "hint");
  });
});
