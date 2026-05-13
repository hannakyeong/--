// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

afterEach(cleanup);

describe("Button", () => {
  it("렌더링: 자식 텍스트와 기본 type='button'", () => {
    render(<Button>Click me</Button>);
    const btn = screen.getByRole("button", { name: "Click me" });
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveAttribute("type", "button");
  });

  it("기본 variant='primary', size='md' 가 data 속성에 반영", () => {
    render(<Button>X</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("data-variant", "primary");
    expect(btn).toHaveAttribute("data-size", "md");
  });

  it("variant/size prop을 data 속성으로 노출", () => {
    render(
      <Button variant="outline" size="lg">
        X
      </Button>,
    );
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("data-variant", "outline");
    expect(btn).toHaveAttribute("data-size", "lg");
  });

  it("클릭 핸들러 호출", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disabled일 때 클릭되지 않음", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Go
      </Button>,
    );
    const btn = screen.getByRole("button");
    expect(btn).toBeDisabled();
    await userEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("type prop을 'submit'으로 지정 가능", () => {
    render(<Button type="submit">Submit</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  it("사용자 className이 ui-button과 함께 적용", () => {
    render(<Button className="extra">X</Button>);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("ui-button");
    expect(btn.className).toContain("extra");
  });

  it("aria-label 등 추가 HTML props 전달", () => {
    render(<Button aria-label="close">×</Button>);
    expect(screen.getByRole("button", { name: "close" })).toBeInTheDocument();
  });
});
