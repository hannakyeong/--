import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Banner } from "./Banner";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/?node-id=45-328";

const DEFAULT_ALT =
  "마비노기 모바일 달밤의 늑대인간 카카오톡 이모티콘 신규출시";

const meta = {
  title: "UI/Banner",
  component: Banner,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    alt: {
      control: "text",
      description: "이미지 alt 텍스트. 기본값은 캠페인 설명 문구.",
    },
  },
  args: {
    alt: DEFAULT_ALT,
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = await canvas.findByRole("img", { name: DEFAULT_ALT });
    await expect(img).toBeInTheDocument();
  },
};

export const WithCustomAlt: Story = {
  args: { alt: "커스텀 캠페인 배너" },
};

export const Constrained: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 800 }}>
        <Story />
      </div>
    ),
  ],
};
