// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SearchBar } from "./SearchBar";

afterEach(cleanup);

describe("SearchBar", () => {
  it("기본 placeholder는 '게임명 검색'", () => {
    render(<SearchBar />);
    expect(screen.getByPlaceholderText("게임명 검색")).toBeInTheDocument();
  });

  it("placeholder 오버라이드 가능", () => {
    render(<SearchBar placeholder="아이디 검색" />);
    expect(screen.getByPlaceholderText("아이디 검색")).toBeInTheDocument();
  });

  it("search 버튼은 '검색' aria-label을 가진다", () => {
    render(<SearchBar />);
    expect(screen.getByRole("button", { name: "검색" })).toBeInTheDocument();
  });

  it("uncontrolled: 입력 시 value가 갱신되고 data-filled가 붙는다", () => {
    const { container } = render(<SearchBar />);
    const root = container.querySelector(".ui-search-bar") as HTMLElement;
    const input = screen.getByPlaceholderText(
      "게임명 검색",
    ) as HTMLInputElement;

    expect(root.hasAttribute("data-filled")).toBe(false);
    fireEvent.change(input, { target: { value: "메이플" } });
    expect(input.value).toBe("메이플");
    expect(root).toHaveAttribute("data-filled", "true");
  });

  it("controlled: value가 빈 문자열일 땐 data-filled 없음", () => {
    const { container } = render(<SearchBar value="" onChange={() => {}} />);
    const root = container.querySelector(".ui-search-bar") as HTMLElement;
    expect(root.hasAttribute("data-filled")).toBe(false);
  });

  it("controlled: value가 있으면 data-filled가 붙는다", () => {
    const { container } = render(<SearchBar value="abc" onChange={() => {}} />);
    const root = container.querySelector(".ui-search-bar") as HTMLElement;
    expect(root).toHaveAttribute("data-filled", "true");
  });

  it("state prop이 지정되면 data-state로 노출되고 자동 data-filled는 무시된다", () => {
    const { container } = render(
      <SearchBar state="focus" defaultValue="abc" />,
    );
    const root = container.querySelector(".ui-search-bar") as HTMLElement;
    expect(root).toHaveAttribute("data-state", "focus");
    expect(root.hasAttribute("data-filled")).toBe(false);
  });

  it("Enter 키로 onSearch가 현재 값과 함께 호출된다", () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    const input = screen.getByPlaceholderText("게임명 검색");
    fireEvent.change(input, { target: { value: "마비노기" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSearch).toHaveBeenCalledWith("마비노기");
  });

  it("search 버튼 클릭으로 onSearch가 호출된다", () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} defaultValue="버블파이터" />);
    fireEvent.click(screen.getByRole("button", { name: "검색" }));
    expect(onSearch).toHaveBeenCalledWith("버블파이터");
  });

  it("외부 onChange도 함께 호출된다", () => {
    const onChange = vi.fn();
    render(<SearchBar onChange={onChange} />);
    const input = screen.getByPlaceholderText("게임명 검색");
    fireEvent.change(input, { target: { value: "x" } });
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
