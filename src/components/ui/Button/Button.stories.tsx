import { Fragment } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Button, type ButtonSize, type ButtonVariant } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7--%EB%B3%B5%EC%82%AC-?node-id=7-1079";

const ALL_VARIANTS: ButtonVariant[] = ["primary", "secondary", "outline"];
const ALL_SIZES: ButtonSize[] = ["lg", "md", "sm"];

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ALL_VARIANTS,
      description: "버튼 스타일. Figma의 style 속성에 매핑.",
    },
    size: {
      control: "select",
      options: ALL_SIZES,
      description: "버튼 크기. Figma의 size 속성에 매핑.",
    },
    disabled: { control: "boolean" },
    children: { control: "text" },
    onClick: { action: "clicked" },
  },
  args: {
    variant: "primary",
    size: "md",
    children: "Button",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PrimaryLarge: Story = { args: { variant: "primary", size: "lg" } };
export const PrimaryMedium: Story = {
  args: { variant: "primary", size: "md" },
};
export const PrimarySmall: Story = { args: { variant: "primary", size: "sm" } };
export const SecondaryLarge: Story = {
  args: { variant: "secondary", size: "lg" },
};
export const SecondaryMedium: Story = {
  args: { variant: "secondary", size: "md" },
};
export const SecondarySmall: Story = {
  args: { variant: "secondary", size: "sm" },
};
export const OutlineLarge: Story = { args: { variant: "outline", size: "lg" } };
export const OutlineMedium: Story = {
  args: { variant: "outline", size: "md" },
};
export const OutlineSmall: Story = { args: { variant: "outline", size: "sm" } };

export const Disabled: Story = {
  args: { variant: "primary", size: "md", disabled: true },
  parameters: {
    docs: {
      description: {
        story:
          "disabled 상태. opacity 0.4 + pointer-events: none. (Figma에 별도 상태 없음, 표준 HTML 속성)",
      },
    },
  },
};

export const Matrix: Story = {
  args: { variant: "primary", size: "md", children: "Button" },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          'Figma 노드 7:1079 "Button" 매트릭스 — 3 variant × 3 size. hover/press는 마우스 오버/클릭으로 확인.',
      },
    },
  },
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto repeat(3, max-content)",
        rowGap: "var(--spacing-xl)",
        columnGap: "var(--spacing-2xl)",
        alignItems: "center",
        padding: "var(--spacing-xl)",
      }}
    >
      <span />
      {ALL_SIZES.map((s) => (
        <span
          key={s}
          style={{
            fontFamily: "var(--type-b3-body-font-family)",
            fontSize: "var(--type-b3-body-font-size)",
            fontWeight: "var(--type-b3-body-font-weight)",
            lineHeight: "var(--type-b3-body-line-height)",
            color: "var(--color-text-secondary)",
            textAlign: "center",
          }}
        >
          {s}
        </span>
      ))}
      {ALL_VARIANTS.map((v) => (
        <Fragment key={v}>
          <span
            style={{
              fontFamily: "var(--type-b3-body-font-family)",
              fontSize: "var(--type-b3-body-font-size)",
              fontWeight: "var(--type-b3-body-font-weight)",
              lineHeight: "var(--type-b3-body-line-height)",
              color: "var(--color-text-secondary)",
            }}
          >
            {v}
          </span>
          {ALL_SIZES.map((s) => (
            <div key={s} style={{ display: "flex", justifyContent: "center" }}>
              <Button variant={v} size={s}>
                Button
              </Button>
            </div>
          ))}
        </Fragment>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button", { name: "Button" });
    await expect(buttons).toHaveLength(9);
    for (const btn of buttons) {
      await expect(btn).toHaveAttribute("type", "button");
      await expect(btn.getAttribute("data-variant")).toMatch(
        /^(primary|secondary|outline)$/,
      );
      await expect(btn.getAttribute("data-size")).toMatch(/^(lg|md|sm)$/);
    }
    await userEvent.click(buttons[0]);
  },
};
