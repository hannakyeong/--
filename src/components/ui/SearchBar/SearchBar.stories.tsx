import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { SearchBar } from "./SearchBar";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7--%EB%B3%B5%EC%82%AC-?node-id=9-1652";

const meta = {
  title: "UI/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    state: {
      control: "select",
      options: [undefined, "default", "focus", "fill"],
    },
    placeholder: { control: "text" },
    onSearch: { action: "onSearch" },
  },
  args: {
    placeholder: "게임명 검색",
    onSearch: fn(),
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { state: "default" },
};

export const Focus: Story = {
  args: { state: "focus" },
  parameters: {
    docs: {
      description: {
        story:
          'state="focus"로 강제. 실제 사용 시엔 state를 비우면 :focus-within에 따라 자동 적용.',
      },
    },
  },
};

export const Fill: Story = {
  args: { state: "fill", defaultValue: "카트라이더" },
  parameters: {
    docs: {
      description: {
        story:
          'state="fill"로 강제. 입력값이 들어간 상태를 시각화. 자동 처리: value가 있으면 data-filled가 붙음.',
      },
    },
  },
};

export const Interactive: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "state를 지정하지 않으면 포커스/값에 따라 자동 전환. Enter 또는 search 버튼 클릭 시 onSearch 발화.",
      },
    },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText("게임명 검색");
    await userEvent.type(input, "메이플");
    await userEvent.keyboard("{Enter}");
    await expect(args.onSearch).toHaveBeenCalledWith("메이플");
  },
};

export const AllStates: Story = {
  parameters: {
    docs: {
      description: { story: "default / focus / fill 3 상태를 나란히 비교." },
    },
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-md)",
      }}
    >
      <SearchBar {...args} state="default" />
      <SearchBar {...args} state="focus" />
      <SearchBar {...args} state="fill" defaultValue="카트라이더" />
    </div>
  ),
};
