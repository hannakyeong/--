// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Footer } from "./Footer";

afterEach(cleanup);

describe("Footer", () => {
  it("<footer> 시맨틱 요소로 렌더", () => {
    const { container } = render(<Footer />);
    const el = container.querySelector("footer");
    expect(el).toBeInTheDocument();
    expect(el?.className).toContain("ui-footer");
  });

  it("기본 링크가 모두 렌더됨", () => {
    render(<Footer />);
    for (const label of [
      "이용약관",
      "개인정보처리방침",
      "고객센터",
      "회사소개",
      "넥슨PC방",
    ]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });

  it("기본 카피라이트 렌더", () => {
    render(<Footer />);
    expect(
      screen.getByText("© NEXON Korea Corporation All Rights Reserved."),
    ).toBeInTheDocument();
  });

  it("href가 있는 링크는 <a>로 렌더", () => {
    render(
      <Footer
        linkGroups={[[{ label: "약관", href: "/terms" }]]}
        copyright="x"
      />,
    );
    const a = screen.getByText("약관");
    expect(a.tagName.toLowerCase()).toBe("a");
    expect(a).toHaveAttribute("href", "/terms");
  });

  it("href가 없는 링크는 <button>로 렌더", () => {
    render(<Footer linkGroups={[[{ label: "회사소개" }]]} copyright="x" />);
    const btn = screen.getByText("회사소개");
    expect(btn.tagName.toLowerCase()).toBe("button");
    expect(btn).toHaveAttribute("type", "button");
  });

  it("onClick 핸들러 호출", async () => {
    const onClick = vi.fn();
    render(
      <Footer linkGroups={[[{ label: "회사소개", onClick }]]} copyright="x" />,
    );
    await userEvent.click(screen.getByText("회사소개"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("커스텀 companyInfo와 copyright 렌더", () => {
    render(
      <Footer
        linkGroups={[[{ label: "x" }]]}
        companyInfo={<p>회사 정보</p>}
        copyright="© 2026"
      />,
    );
    expect(screen.getByText("회사 정보")).toBeInTheDocument();
    expect(screen.getByText("© 2026")).toBeInTheDocument();
  });

  it("디바이더는 항목 사이에만 들어감 (N-1개)", () => {
    const { container } = render(
      <Footer
        linkGroups={[
          [{ label: "a" }, { label: "b" }, { label: "c" }, { label: "d" }],
        ]}
        copyright="x"
      />,
    );
    const dividers = container.querySelectorAll(".ui-footer__divider");
    expect(dividers).toHaveLength(3);
  });

  it("className은 ui-footer와 함께 적용", () => {
    const { container } = render(<Footer className="extra" />);
    const el = container.querySelector("footer");
    expect(el?.className).toContain("ui-footer");
    expect(el?.className).toContain("extra");
  });
});
