import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, waitFor, within } from "@storybook/test";
import { CardItem } from "./CardItem";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7--%EB%B3%B5%EC%82%AC-?node-id=9-597";

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop";

const meta = {
  title: "UI/CardItem",
  component: CardItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    layout: {
      control: "radio",
      options: ["vertical", "horizontal"],
    },
    status: {
      control: "radio",
      options: [undefined, "default", "hover"],
    },
    showUpdateBadge: { control: "boolean" },
    devices: {
      control: "check",
      options: ["desktop", "mobile"],
    },
    name: { control: "text" },
    category: { control: "text" },
  },
  args: {
    layout: "vertical",
    image: { src: PLACEHOLDER_IMAGE, alt: "game thumbnail" },
    name: "game name",
    category: "game category",
    showUpdateBadge: true,
    devices: ["desktop", "mobile"],
  },
} satisfies Meta<typeof CardItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultVertical: Story = {
  args: { layout: "vertical", status: "default" },
  parameters: {
    docs: {
      description: {
        story:
          "Figma 노드 9:563 — state=default × style=vertical (300×326). 그림자 없음.",
      },
    },
  },
};

export const DefaultHorizontal: Story = {
  args: { layout: "horizontal", status: "default" },
  parameters: {
    docs: {
      description: {
        story:
          "Figma 노드 9:630 — state=default × style=horizontal (600×200). 그림자 없음.",
      },
    },
  },
};

export const HoverVertical: Story = {
  args: { layout: "vertical", status: "hover" },
  parameters: {
    docs: {
      description: {
        story:
          "Figma 노드 9:581 — state=hover × style=vertical. shadow-sm + 이미지 1.1배 줌. `status='hover'`로 강제 적용한 정적 표시.",
      },
    },
  },
};

export const HoverHorizontal: Story = {
  args: { layout: "horizontal", status: "hover" },
  parameters: {
    docs: {
      description: {
        story:
          "Figma 노드 9:642 — state=hover × style=horizontal. shadow-sm + 이미지 1.1배 줌. `status='hover'`로 강제 적용한 정적 표시.",
      },
    },
  },
};

export const StateComparison: Story = {
  args: { status: undefined },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "default ↔ hover 상태를 나란히 비교. 좌측은 그림자 없음·이미지 원본 크기, 우측은 shadow-sm·이미지 scale(1.1).",
      },
    },
  },
  render: (args) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "var(--spacing-3xl)",
        alignItems: "start",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-md)",
        }}
      >
        <strong>state = default</strong>
        <CardItem {...args} status="default" />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-md)",
        }}
      >
        <strong>state = hover</strong>
        <CardItem {...args} status="hover" />
      </div>
    </div>
  ),
};

export const InteractiveHoverVertical: Story = {
  args: { layout: "vertical" },
  parameters: {
    docs: {
      description: {
        story:
          "마우스 hover 인터랙션 시연. play function이 실제 `:hover`를 트리거 → transition(box-shadow + scale 1.1) 동작을 Interactions 패널에서 단계별로 확인 가능.",
      },
    },
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("button");

    await step(
      "마우스 hover → shadow-sm + 이미지 scale(1.1) 적용",
      async () => {
        await userEvent.hover(card);
        await waitFor(() => {
          const shadow = window.getComputedStyle(card).boxShadow;
          expect(shadow).not.toBe("none");
        });
      },
    );

    await step("마우스 unhover → 원상 복귀", async () => {
      await userEvent.unhover(card);
      await waitFor(() => {
        const shadow = window.getComputedStyle(card).boxShadow;
        expect(shadow).toBe("none");
      });
    });

    await step("재차 hover → transition 재현", async () => {
      await userEvent.hover(card);
    });
  },
};

export const InteractiveHoverHorizontal: Story = {
  args: { layout: "horizontal" },
  parameters: {
    docs: {
      description: {
        story:
          "horizontal 레이아웃에서의 hover 인터랙션 시연. vertical과 동일하게 shadow-sm + 이미지 scale(1.1).",
      },
    },
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("button");

    await step("마우스 hover", async () => {
      await userEvent.hover(card);
      await waitFor(() => {
        const shadow = window.getComputedStyle(card).boxShadow;
        expect(shadow).not.toBe("none");
      });
    });

    await step("마우스 unhover", async () => {
      await userEvent.unhover(card);
      await waitFor(() => {
        const shadow = window.getComputedStyle(card).boxShadow;
        expect(shadow).toBe("none");
      });
    });
  },
};

export const WithoutUpdateBadge: Story = {
  args: { showUpdateBadge: false },
  parameters: {
    docs: {
      description: {
        story: "Update 배지를 숨긴 상태. 우측 기기 아이콘만 표시.",
      },
    },
  },
};

export const WithoutDevices: Story = {
  args: { devices: [] },
  parameters: {
    docs: {
      description: { story: "기기 아이콘이 모두 비활성화된 상태." },
    },
  },
};

export const DesktopOnly: Story = {
  args: { devices: ["desktop"] },
  parameters: {
    docs: { description: { story: "PC만 지원하는 게임." } },
  },
};

export const Playground: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "모든 control을 자유롭게 조정 가능. 카드를 hover하면 그림자 + 이미지 줌 효과 확인.",
      },
    },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(args.name)).toBeInTheDocument();
    if (args.category) {
      await expect(canvas.getByText(args.category)).toBeInTheDocument();
    }
    if (args.showUpdateBadge) {
      await expect(canvas.getByText("Update")).toBeInTheDocument();
    }
  },
};
