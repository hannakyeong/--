import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Footer } from "./Footer";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7--%EB%B3%B5%EC%82%AC-?node-id=10-454";

const meta = {
  title: "UI/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: {
    docs: {
      description: { story: "Figma 노드 10:454 그대로의 기본 푸터." },
    },
  },
};

export const WithHrefs: Story = {
  args: {
    linkGroups: [
      [
        { label: "이용약관", href: "/terms" },
        { label: "개인정보처리방침", href: "/privacy" },
        { label: "고객센터", href: "https://help.example.com" },
      ],
    ],
  },
  parameters: {
    docs: {
      description: {
        story: "href가 있으면 <a> 태그로 렌더, 없으면 <button>으로 렌더.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const terms = canvas.getByText("이용약관");
    await expect(terms.tagName.toLowerCase()).toBe("a");
    await expect(terms).toHaveAttribute("href", "/terms");
  },
};

export const ClickableButtons: Story = {
  args: {
    linkGroups: [
      [
        { label: "회사소개", onClick: () => alert("회사소개") },
        { label: "채용안내", onClick: () => alert("채용안내") },
      ],
    ],
  },
  parameters: {
    docs: {
      description: {
        story: "href 없이 onClick만 있는 경우 button으로 렌더되며 클릭 가능.",
      },
    },
  },
};

export const Minimal: Story = {
  args: {
    linkGroups: [[{ label: "Privacy" }, { label: "Terms" }]],
    companyInfo: <p className="ui-footer__company">My Company Inc.</p>,
    copyright: "© 2026 My Company",
  },
  parameters: {
    docs: {
      description: { story: "최소 콘텐츠 푸터." },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Privacy")).toBeInTheDocument();
    await expect(canvas.getByText("© 2026 My Company")).toBeInTheDocument();
  },
};

export const InteractiveLinks: Story = {
  parameters: {
    docs: {
      description: {
        story: "기본 푸터 — 모든 링크가 button 시맨틱으로 클릭 가능.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const terms = canvas.getByRole("button", { name: "이용약관" });
    await userEvent.click(terms);
    await expect(terms).toBeInTheDocument();
  },
};
