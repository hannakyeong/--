// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Filter } from "./Filter";

afterEach(cleanup);

describe("Filter", () => {
  it("렌더링: 자식 텍스트가 보이고 type='button'", () => {
    render(<Filter>FILTER</Filter>);
    const btn = screen.getByRole("button", { name: "FILTER" });
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveAttribute("type", "button");
  });

  it("selected=true일 때 aria-pressed='true', data-selected='true'", () => {
    render(<Filter selected>FILTER</Filter>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(btn).toHaveAttribute("data-selected", "true");
  });

  it("selected 기본값은 false → aria-pressed='false'", () => {
    render(<Filter>FILTER</Filter>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-pressed", "false");
    expect(btn).toHaveAttribute("data-selected", "false");
  });

  it("클릭 시 onClick 호출", async () => {
    const onClick = vi.fn();
    render(<Filter onClick={onClick}>FILTER</Filter>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disabled일 때 클릭되지 않음", async () => {
    const onClick = vi.fn();
    render(
      <Filter disabled onClick={onClick}>
        FILTER
      </Filter>,
    );
    const btn = screen.getByRole("button");
    expect(btn).toBeDisabled();
    await userEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("className prop이 ui-filter와 함께 적용됨", () => {
    render(<Filter className="extra">FILTER</Filter>);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("ui-filter");
    expect(btn.className).toContain("extra");
  });
});
