import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { SwiperPagenation } from "./SwiperPagenation";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7--%EB%B3%B5%EC%82%AC-?node-id=7-1158";

const STAGE_BG = "var(--color-background-footer)";

const meta = {
  title: "UI/SwiperPagenation",
  component: SwiperPagenation,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    backgrounds: { default: "dark" },
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    gameName: { control: "text" },
    eventName: { control: "text" },
    active: { control: "boolean" },
    onClick: { action: "clicked" },
  },
  args: {
    gameName: "game name",
    eventName: "event name",
    active: false,
  },
  decorators: [
    (Story) => (
      <div style={{ background: STAGE_BG, padding: "var(--spacing-xl)" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SwiperPagenation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { active: false },
};

export const Active: Story = {
  args: { active: true },
};

export const LongEventName: Story = {
  args: {
    gameName: "메이플스토리",
    eventName: "여름맞이 한정 이벤트 — 지금 바로 참여하세요",
  },
  parameters: {
    docs: {
      description: {
        story: "eventName이 길면 ellipsis로 잘립니다 (S1Subtitle).",
      },
    },
  },
};

export const Pair: Story = {
  args: { active: false },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story: "Figma 원본과 동일한 default + active 나란히 비교.",
      },
    },
  },
  render: () => (
    <div style={{ display: "flex", gap: "var(--spacing-sm)" }}>
      <SwiperPagenation gameName="game name" eventName="event name" />
      <SwiperPagenation gameName="game name" eventName="event name" active />
    </div>
  ),
};

const ITEMS = [
  { gameName: "메이플스토리", eventName: "여름맞이 이벤트" },
  { gameName: "배틀그라운드", eventName: "시즌 패스 출시" },
  { gameName: "FIFA Online 4", eventName: "신규 카드 업데이트" },
  { gameName: "서든어택", eventName: "프리미엄 무기 추가" },
];

export const InteractiveList: Story = {
  args: { active: false },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "여러 개 중 하나만 active. 클릭 시 active가 이동 (사용자가 자체 상태 관리).",
      },
    },
  },
  render: () => {
    const [selected, setSelected] = useState(1);
    return (
      <div style={{ display: "flex", gap: "var(--spacing-sm)" }}>
        {ITEMS.map((item, i) => (
          <SwiperPagenation
            key={item.gameName}
            gameName={item.gameName}
            eventName={item.eventName}
            active={i === selected}
            onClick={() => setSelected(i)}
          />
        ))}
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");
    await expect(buttons).toHaveLength(4);
    await expect(buttons[1]).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(buttons[2]);
    await expect(buttons[2]).toHaveAttribute("aria-pressed", "true");
    await expect(buttons[1]).toHaveAttribute("aria-pressed", "false");
  },
};
