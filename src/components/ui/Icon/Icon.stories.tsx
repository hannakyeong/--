import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Icon, type IconName } from "./Icon";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7--%EB%B3%B5%EC%82%AC-?node-id=5-1437";

const ALL_NAMES: IconName[] = [
  "location",
  "search",
  "chevronLeft",
  "chevronRight",
  "menu",
  "newpage",
  "desktop",
  "mobile",
  "card",
];

const meta = {
  title: "UI/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    name: {
      control: "select",
      options: ALL_NAMES,
      description: "렌더링할 아이콘 이름 (Figma 노드 이름과 1:1 매칭)",
    },
    size: {
      control: { type: "number", min: 12, max: 96, step: 2 },
      description: "SVG width/height. 숫자(px) 또는 CSS 길이 문자열.",
    },
    color: {
      control: "text",
      description: "CSS color. 미지정 시 var(--color-icon-grey) 사용.",
    },
    "aria-label": {
      control: "text",
      description: '있으면 role="img"로 노출, 없으면 aria-hidden(장식용).',
    },
  },
  args: {
    name: "search",
    size: 24,
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Location: Story = { args: { name: "location" } };
export const Search: Story = { args: { name: "search" } };
export const ChevronLeft: Story = { args: { name: "chevronLeft" } };
export const ChevronRight: Story = { args: { name: "chevronRight" } };
export const Menu: Story = { args: { name: "menu" } };
export const Newpage: Story = { args: { name: "newpage" } };
export const Desktop: Story = { args: { name: "desktop" } };
export const Mobile: Story = { args: { name: "mobile" } };
export const Card: Story = { args: { name: "card" } };

export const Gallery: Story = {
  args: { name: "search" },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          'Figma 노드 5:1437 "Icon" 섹션에 포함된 9종 아이콘 전체. 기본 색상은 var(--color-icon-grey).',
      },
    },
  },
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(80px, 1fr))",
        gap: "var(--spacing-md)",
        padding: "var(--spacing-md)",
      }}
    >
      {ALL_NAMES.map((n) => (
        <div
          key={n}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-xs)",
          }}
        >
          <Icon name={n} aria-label={n} />
          <span
            style={{
              font: "var(--type-c1-caption)",
              fontFamily: "var(--font-family-sans)",
              fontSize: "var(--font-size-11)",
              lineHeight: "var(--line-height-16)",
              color: "var(--color-text-secondary)",
            }}
          >
            {n}
          </span>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const n of ALL_NAMES) {
      const svg = canvas.getByLabelText(n);
      await expect(svg).toBeInTheDocument();
      await expect(svg.tagName.toLowerCase()).toBe("svg");
      await expect(svg.getAttribute("data-icon")).toBe(n);
    }
  },
};

export const Sized: Story = {
  args: { name: "search", size: 48 },
  parameters: {
    docs: {
      description: { story: "size prop으로 크기 조절. 24/32/48/64 예시." },
    },
  },
  render: () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-lg)",
      }}
    >
      {[24, 32, 48, 64].map((s) => (
        <Icon key={s} name="search" size={s} aria-label={`search-${s}`} />
      ))}
    </div>
  ),
};

export const Colored: Story = {
  args: { name: "location" },
  parameters: {
    docs: {
      description: {
        story:
          "색상은 부모의 color 또는 color prop을 통해 토큰으로 제어. (예: var(--color-text-recommend))",
      },
    },
  },
  render: () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-lg)",
      }}
    >
      <Icon name="location" />
      <Icon name="location" color="var(--color-text-primary)" />
      <Icon name="location" color="var(--color-text-recommend)" />
      <Icon name="location" color="var(--color-background-active)" />
      <Icon name="location" color="var(--color-background-pick)" />
    </div>
  ),
};
