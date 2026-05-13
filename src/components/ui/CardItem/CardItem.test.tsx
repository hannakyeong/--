// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CardItem } from "./CardItem";

const BASE_IMAGE = { src: "/test.png", alt: "test thumbnail" };

afterEach(cleanup);

describe("CardItem", () => {
  it("name과 category 텍스트를 렌더링한다", () => {
    render(<CardItem image={BASE_IMAGE} name="Mabinogi" category="MMORPG" />);
    expect(screen.getByText("Mabinogi")).toBeInTheDocument();
    expect(screen.getByText("MMORPG")).toBeInTheDocument();
  });

  it("category 미지정 시 카테고리 요소를 렌더링하지 않는다", () => {
    render(<CardItem image={BASE_IMAGE} name="Solo" />);
    expect(screen.queryByText(/category/i)).not.toBeInTheDocument();
  });

  it("showUpdateBadge=true 시 'Update' 배지가 표시된다", () => {
    render(<CardItem image={BASE_IMAGE} name="X" showUpdateBadge />);
    expect(screen.getByText("Update")).toBeInTheDocument();
  });

  it("showUpdateBadge=false (기본) 시 배지를 렌더링하지 않는다", () => {
    render(<CardItem image={BASE_IMAGE} name="X" />);
    expect(screen.queryByText("Update")).not.toBeInTheDocument();
  });

  it("devices에 따라 desktop/mobile 아이콘이 표시된다", () => {
    render(<CardItem image={BASE_IMAGE} name="X" devices={["desktop"]} />);
    expect(screen.getByLabelText("PC 지원")).toBeInTheDocument();
    expect(screen.queryByLabelText("모바일 지원")).not.toBeInTheDocument();
  });

  it("devices=[]일 때 아이콘이 없다", () => {
    render(<CardItem image={BASE_IMAGE} name="X" devices={[]} />);
    expect(screen.queryByLabelText("PC 지원")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("모바일 지원")).not.toBeInTheDocument();
  });

  it("layout prop이 data-layout 속성에 반영된다", () => {
    const { rerender } = render(
      <CardItem image={BASE_IMAGE} name="X" layout="vertical" />,
    );
    expect(screen.getByRole("button")).toHaveAttribute(
      "data-layout",
      "vertical",
    );
    rerender(<CardItem image={BASE_IMAGE} name="X" layout="horizontal" />);
    expect(screen.getByRole("button")).toHaveAttribute(
      "data-layout",
      "horizontal",
    );
  });

  it("status='hover'가 data-status에 반영된다", () => {
    render(<CardItem image={BASE_IMAGE} name="X" status="hover" />);
    expect(screen.getByRole("button")).toHaveAttribute("data-status", "hover");
  });

  it("onClick 핸들러가 클릭 시 호출된다", () => {
    const onClick = vi.fn();
    render(<CardItem image={BASE_IMAGE} name="X" onClick={onClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("className이 ui-card-item과 함께 적용된다", () => {
    render(<CardItem image={BASE_IMAGE} name="X" className="extra" />);
    const el = screen.getByRole("button");
    expect(el.className).toContain("ui-card-item");
    expect(el.className).toContain("extra");
  });
});
