import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Badge } from "./Badge";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7--%EB%B3%B5%EC%82%AC-?node-id=8-49";

const meta = {
  title: "UI/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    type: {
      control: "select",
      options: ["recommend", "pick", "update"],
    },
    children: { control: "text" },
  },
  args: {
    type: "recommend",
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Recommend: Story = { args: { type: "recommend" } };
export const Pick: Story = { args: { type: "pick" } };
export const Update: Story = {
  args: { type: "update" },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7--%EB%B3%B5%EC%82%AC-?node-id=9-421",
    },
    docs: {
      description: {
        story:
          "Figma 노드 9:421의 updateBadge. 녹색 배경, 기본 텍스트 'Update'.",
      },
    },
  },
};

export const CustomText: Story = {
  args: { type: "recommend", children: "NEW" },
  parameters: {
    docs: {
      description: {
        story:
          "children으로 텍스트를 오버라이드 가능. 미지정 시 type별 기본 텍스트 사용 (recommend=추천, pick=Pick, update=Update).",
      },
    },
  },
};

export const Pair: Story = {
  args: { type: "recommend" },
  parameters: {
    docs: {
      description: { story: "Figma 노드 8:49 원본과 동일한 두 변형 나란히." },
    },
  },
  render: () => (
    <div style={{ display: "flex", gap: "var(--spacing-sm)" }}>
      <Badge type="pick" />
      <Badge type="recommend" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Pick")).toBeInTheDocument();
    await expect(canvas.getByText("추천")).toBeInTheDocument();
  },
};

export const Trio: Story = {
  args: { type: "recommend" },
  parameters: {
    docs: {
      description: {
        story: "전체 3종 (recommend / pick / update) 나란히 비교.",
      },
    },
  },
  render: () => (
    <div style={{ display: "flex", gap: "var(--spacing-sm)" }}>
      <Badge type="recommend" />
      <Badge type="pick" />
      <Badge type="update" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("추천")).toBeInTheDocument();
    await expect(canvas.getByText("Pick")).toBeInTheDocument();
    await expect(canvas.getByText("Update")).toBeInTheDocument();
  },
};
