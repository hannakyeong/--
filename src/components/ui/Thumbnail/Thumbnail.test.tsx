// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Thumbnail } from "./Thumbnail";

afterEach(cleanup);

describe("Thumbnail", () => {
  it("src와 alt를 img 요소에 전달", () => {
    render(<Thumbnail src="/x.jpg" alt="hello" />);
    const img = screen.getByAltText("hello");
    expect(img).toBeInTheDocument();
    expect(img.tagName.toLowerCase()).toBe("img");
    expect(img).toHaveAttribute("src", "/x.jpg");
  });

  it("기본 width=153, height=192 (px)", () => {
    const { container } = render(<Thumbnail src="/x.jpg" alt="a" />);
    const box = container.querySelector(".ui-thumbnail") as HTMLElement;
    expect(box.style.width).toBe("153px");
    expect(box.style.height).toBe("192px");
  });

  it("숫자 width/height는 px로 변환", () => {
    const { container } = render(
      <Thumbnail src="/x.jpg" alt="a" width={100} height={120} />,
    );
    const box = container.querySelector(".ui-thumbnail") as HTMLElement;
    expect(box.style.width).toBe("100px");
    expect(box.style.height).toBe("120px");
  });

  it("문자열 width/height는 그대로 적용", () => {
    const { container } = render(
      <Thumbnail src="/x.jpg" alt="a" width="50%" height="auto" />,
    );
    const box = container.querySelector(".ui-thumbnail") as HTMLElement;
    expect(box.style.width).toBe("50%");
    expect(box.style.height).toBe("auto");
  });

  it("className은 ui-thumbnail과 함께 적용", () => {
    const { container } = render(
      <Thumbnail src="/x.jpg" alt="a" className="extra" />,
    );
    const box = container.querySelector(".ui-thumbnail") as HTMLElement;
    expect(box.className).toContain("ui-thumbnail");
    expect(box.className).toContain("extra");
  });

  it("img에 추가 HTML 속성 전달 (loading 등)", () => {
    render(<Thumbnail src="/x.jpg" alt="a" loading="lazy" />);
    expect(screen.getByAltText("a")).toHaveAttribute("loading", "lazy");
  });
});
