import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { RecommendItem } from "./RecommendItem";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7--%EB%B3%B5%EC%82%AC-?node-id=8-114";

const SAMPLE_IMAGE =
  "https://www.figma.com/api/mcp/asset/7bac8e02-d351-4cbf-bae2-f328d8c5e5f7";

const meta = {
  title: "UI/RecommendItem",
  component: RecommendItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    badgeType: { control: "select", options: ["recommend", "pick"] },
    status: { control: "select", options: [undefined, "default", "hover"] },
    name: { control: "text" },
  },
  args: {
    image: { src: SAMPLE_IMAGE, alt: "Game thumbnail" },
    name: "Game name",
    badgeType: "pick",
  },
} satisfies Meta<typeof RecommendItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { status: "default" },
};

export const Hover: Story = {
  args: { status: "hover" },
  parameters: {
    docs: {
      description: {
        story:
          'status="hover"로 강제. 실제 사용 시엔 status를 비우면 :hover에 따라 자동으로 적용됨.',
      },
    },
  },
};

export const Interactive: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "status를 지정하지 않으면 마우스 hover 시 shadow와 이미지 확대 효과가 자동 동작.",
      },
    },
  },
};

export const LongName: Story = {
  args: {
    status: "default",
    name: "매우 긴 게임 이름 테스트 카트라이더 러쉬 플러스",
  },
};

export const Pair: Story = {
  args: { status: "default" },
  parameters: {
    docs: {
      description: { story: "default와 hover를 나란히 비교." },
    },
  },
  render: (args) => (
    <div style={{ display: "flex", gap: "var(--spacing-md)" }}>
      <RecommendItem {...args} status="default" />
      <RecommendItem {...args} status="hover" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const names = canvas.getAllByText("Game name");
    await expect(names).toHaveLength(2);
    await expect(canvas.getAllByText("Pick")).toHaveLength(2);
  },
};
