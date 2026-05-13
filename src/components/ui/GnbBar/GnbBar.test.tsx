// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GnbBar } from "./GnbBar";

afterEach(cleanup);

describe("GnbBar", () => {
  it("렌더 시 '메뉴', '회원가입', '로그인' 텍스트가 보인다", () => {
    render(<GnbBar />);
    expect(screen.getByText("메뉴")).toBeInTheDocument();
    expect(screen.getByText("회원가입")).toBeInTheDocument();
    expect(screen.getByText("로그인")).toBeInTheDocument();
  });

  it("NEXON 로고가 렌더된다", () => {
    render(<GnbBar />);
    expect(screen.getByAltText("NEXON")).toBeInTheDocument();
  });

  it("메뉴 버튼 클릭 시 onMenuClick이 호출된다", async () => {
    const user = userEvent.setup();
    const onMenuClick = vi.fn();
    render(<GnbBar onMenuClick={onMenuClick} />);

    await user.click(screen.getByRole("button", { name: "메뉴 열기" }));
    expect(onMenuClick).toHaveBeenCalledTimes(1);
  });

  it("로그인 버튼 클릭 시 onLoginClick이 호출된다", async () => {
    const user = userEvent.setup();
    const onLoginClick = vi.fn();
    render(<GnbBar onLoginClick={onLoginClick} />);

    await user.click(screen.getByRole("button", { name: "로그인" }));
    expect(onLoginClick).toHaveBeenCalledTimes(1);
  });

  it("회원가입 버튼 클릭 시 onSignUpClick이 호출된다", async () => {
    const user = userEvent.setup();
    const onSignUpClick = vi.fn();
    render(<GnbBar onSignUpClick={onSignUpClick} />);

    await user.click(screen.getByRole("button", { name: "회원가입" }));
    expect(onSignUpClick).toHaveBeenCalledTimes(1);
  });
});
