import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Logo } from "./Logo";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/?node-id=6-1248";

const meta = {
  title: "UI/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    alt: {
      control: "text",
      description: "이미지 alt 텍스트. 기본값 'NEXON'.",
    },
  },
  args: {
    alt: "NEXON",
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = await canvas.findByRole("img", { name: "NEXON" });
    await expect(img).toBeInTheDocument();
  },
};

export const WithCustomAlt: Story = {
  args: { alt: "GS25" },
};
