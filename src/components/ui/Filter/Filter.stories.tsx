import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Filter } from "./Filter";

const meta = {
  title: "UI/Filter",
  component: Filter,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/?node-id=9-151",
    },
  },
  args: {
    children: "FILTER",
    onClick: fn(),
  },
} satisfies Meta<typeof Filter>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: /filter/i });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Selected: Story = {
  args: {
    selected: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Group: Story = {
  render: (args) => (
    <div
      style={{
        display: "inline-flex",
        gap: "var(--spacing-xs)",
        alignItems: "center",
      }}
    >
      <Filter {...args} selected>
        ALL
      </Filter>
      <Filter {...args}>NEW</Filter>
      <Filter {...args}>SALE</Filter>
    </div>
  ),
};
