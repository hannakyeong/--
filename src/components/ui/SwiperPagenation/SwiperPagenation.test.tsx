// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SwiperPagenation } from "./SwiperPagenation";

afterEach(cleanup);

describe("SwiperPagenation", () => {
  it("gameName과 eventName을 모두 렌더링", () => {
    render(<SwiperPagenation gameName="메이플" eventName="여름 이벤트" />);
    expect(screen.getByText("메이플")).toBeInTheDocument();
    expect(screen.getByText("여름 이벤트")).toBeInTheDocument();
  });

  it("기본은 button type='button', aria-pressed=false", () => {
    render(<SwiperPagenation gameName="g" eventName="e" />);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("type", "button");
    expect(btn).toHaveAttribute("aria-pressed", "false");
    expect(btn).toHaveAttribute("data-active", "false");
  });

  it("active prop이 aria-pressed와 data-active에 반영", () => {
    render(<SwiperPagenation gameName="g" eventName="e" active />);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(btn).toHaveAttribute("data-active", "true");
  });

  it("클릭 시 onClick 호출", async () => {
    const onClick = vi.fn();
    render(<SwiperPagenation gameName="g" eventName="e" onClick={onClick} />);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disabled 시 클릭되지 않음", async () => {
    const onClick = vi.fn();
    render(
      <SwiperPagenation
        gameName="g"
        eventName="e"
        disabled
        onClick={onClick}
      />,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("className은 ui-swiper-pagenation과 함께 적용", () => {
    render(<SwiperPagenation gameName="g" eventName="e" className="extra" />);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("ui-swiper-pagenation");
    expect(btn.className).toContain("extra");
  });

  it("aria-label 등 추가 HTML 속성 전달", () => {
    render(
      <SwiperPagenation gameName="g" eventName="e" aria-label="slide 1" />,
    );
    expect(screen.getByRole("button", { name: "slide 1" })).toBeInTheDocument();
  });
});
