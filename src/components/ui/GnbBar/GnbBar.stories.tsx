import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { GnbBar } from "./GnbBar";

const meta = {
  title: "UI/GnbBar",
  component: GnbBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/?node-id=7-1157",
    },
  },
  args: {
    onMenuClick: fn(),
    onCardClick: fn(),
    onLocationClick: fn(),
    onSignUpClick: fn(),
    onLoginClick: fn(),
  },
} satisfies Meta<typeof GnbBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    const menuButton = canvas.getByRole("button", { name: "메뉴 열기" });
    await userEvent.click(menuButton);
    await expect(args.onMenuClick).toHaveBeenCalledTimes(1);

    const loginButton = canvas.getByRole("button", { name: "로그인" });
    await userEvent.click(loginButton);
    await expect(args.onLoginClick).toHaveBeenCalledTimes(1);
  },
};

export const WithFullWidth: Story = {
  parameters: {
    viewport: {
      defaultViewport: "responsive",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "1280px" }}>
        <Story />
      </div>
    ),
  ],
};
