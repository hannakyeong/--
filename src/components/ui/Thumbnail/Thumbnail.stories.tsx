import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Thumbnail } from "./Thumbnail";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7--%EB%B3%B5%EC%82%AC-?node-id=8-49";

const SAMPLE_1 =
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&q=80";
const SAMPLE_2 =
  "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&q=80";

const meta = {
  title: "UI/Thumbnail",
  component: Thumbnail,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    src: { control: "text" },
    alt: { control: "text" },
    width: { control: "text" },
    height: { control: "text" },
  },
  args: {
    src: SAMPLE_1,
    alt: "thumbnail",
    width: 153,
    height: 192,
  },
} satisfies Meta<typeof Thumbnail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { src: SAMPLE_1, alt: "Game thumbnail 1" },
};

export const Pair: Story = {
  args: { src: SAMPLE_1, alt: "Game thumbnail" },
  parameters: {
    docs: {
      description: { story: "Figma 원본과 동일한 두 썸네일 배치 (153×192)." },
    },
  },
  render: () => (
    <div style={{ display: "flex", gap: "var(--spacing-md)" }}>
      <Thumbnail src={SAMPLE_1} alt="thumb 1" />
      <Thumbnail src={SAMPLE_2} alt="thumb 2" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByAltText("thumb 1")).toBeInTheDocument();
    await expect(canvas.getByAltText("thumb 2")).toBeInTheDocument();
  },
};

export const Sized: Story = {
  args: { src: SAMPLE_1, alt: "sized" },
  parameters: {
    docs: { story: "width/height prop으로 크기 조절." },
  },
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-md)",
        alignItems: "flex-end",
      }}
    >
      <Thumbnail src={SAMPLE_1} alt="100x125" width={100} height={125} />
      <Thumbnail src={SAMPLE_1} alt="153x192" />
      <Thumbnail src={SAMPLE_1} alt="200x250" width={200} height={250} />
    </div>
  ),
};

export const CardImage: Story = {
  args: { src: SAMPLE_1, alt: "Card image", width: 300, height: 200 },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7--%EB%B3%B5%EC%82%AC-?node-id=9-421",
    },
    docs: {
      description: {
        story:
          "Figma 노드 9:421의 card image 인스턴스 (300×200 가로형). 기존 Thumbnail의 width/height prop을 사용한 변형.",
      },
    },
  },
  render: () => (
    <div style={{ display: "flex", gap: "var(--spacing-md)" }}>
      <Thumbnail src={SAMPLE_1} alt="card 1" width={300} height={200} />
      <Thumbnail src={SAMPLE_2} alt="card 2" width={300} height={200} />
    </div>
  ),
};
