import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { useEffect, useState } from "react";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/?node-id=3-1036";

const SPACING_TOKENS = [
  "none",
  "3xs",
  "xxs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
] as const;

const RADIUS_TOKENS = ["none", "xxs", "xs", "sm", "md", "lg", "xl"] as const;

const SHADOW_TOKENS = ["sm", "lg"] as const;

function useResolved(varName: string) {
  const [resolved, setResolved] = useState("");
  useEffect(() => {
    const value = getComputedStyle(document.documentElement)
      .getPropertyValue(varName)
      .trim();
    setResolved(value);
  }, [varName]);
  return resolved;
}

function SpacingRow({ token }: { token: (typeof SPACING_TOKENS)[number] }) {
  const varName = `--spacing-${token}`;
  const value = useResolved(varName);
  return (
    <div
      className="grid items-center gap-[var(--spacing-md)]"
      style={{ gridTemplateColumns: "10rem 5rem 1fr" }}
    >
      <code
        className="text-[var(--font-size-13)]"
        style={{ color: "var(--color-text-primary)" }}
      >
        spacing-{token}
      </code>
      <code
        className="text-[var(--font-size-12)]"
        style={{ color: "var(--color-text-secondary)" }}
      >
        {value || "…"}
      </code>
      <div
        className="h-6"
        style={{
          width: `var(${varName})`,
          minWidth: "1px",
          backgroundColor: "var(--color-background-active)",
          borderRadius: "var(--radius-xs)",
        }}
      />
    </div>
  );
}

function RadiusCell({ token }: { token: (typeof RADIUS_TOKENS)[number] }) {
  const varName = `--radius-${token}`;
  const value = useResolved(varName);
  return (
    <div className="flex flex-col items-center gap-[var(--spacing-xs)]">
      <div
        className="h-20 w-20 border"
        style={{
          backgroundColor: "var(--color-background-grey)",
          borderColor: "var(--color-border-secondary)",
          borderRadius: `var(${varName})`,
        }}
      />
      <div className="flex flex-col items-center gap-[2px]">
        <code
          className="text-[var(--font-size-12)]"
          style={{ color: "var(--color-text-primary)" }}
        >
          radius-{token}
        </code>
        <code
          className="text-[var(--font-size-11)]"
          style={{ color: "var(--color-text-grey)" }}
        >
          {value || "…"}
        </code>
      </div>
    </div>
  );
}

function ShadowCell({ token }: { token: (typeof SHADOW_TOKENS)[number] }) {
  const varName = `--shadow-${token}`;
  const value = useResolved(varName);
  return (
    <div className="flex flex-col items-center gap-[var(--spacing-md)]">
      <div
        className="h-24 w-40 rounded-[var(--radius-md)]"
        style={{
          backgroundColor: "var(--color-background-white)",
          boxShadow: `var(${varName})`,
        }}
      />
      <div className="flex flex-col items-center gap-[2px]">
        <code
          className="text-[var(--font-size-13)]"
          style={{ color: "var(--color-text-primary)" }}
        >
          shadow-{token}
        </code>
        <code
          className="text-[var(--font-size-11)]"
          style={{ color: "var(--color-text-grey)" }}
        >
          {value || "…"}
        </code>
      </div>
    </div>
  );
}

function SpacingView() {
  return (
    <div
      className="flex flex-col gap-[var(--spacing-sm)] p-[var(--spacing-xl)]"
      style={{ backgroundColor: "var(--color-background-white)" }}
    >
      {SPACING_TOKENS.map((t) => (
        <SpacingRow key={t} token={t} />
      ))}
    </div>
  );
}

function RadiusView() {
  return (
    <div
      className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-[var(--spacing-lg)] p-[var(--spacing-xl)]"
      style={{ backgroundColor: "var(--color-background-white)" }}
    >
      {RADIUS_TOKENS.map((t) => (
        <RadiusCell key={t} token={t} />
      ))}
    </div>
  );
}

function ShadowView() {
  return (
    <div
      className="grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-[var(--spacing-2xl)] p-[var(--spacing-2xl)]"
      style={{ backgroundColor: "var(--color-background-grey)" }}
    >
      {SHADOW_TOKENS.map((t) => (
        <ShadowCell key={t} token={t} />
      ))}
    </div>
  );
}

const meta = {
  title: "Tokens/Spacing",
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "src/tokens/spacing.css의 spacing, radius, shadow 토큰 시각화.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Spacing: Story = {
  render: () => <SpacingView />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("spacing-md")).toBeInTheDocument();
    await expect(canvas.getByText("spacing-3xl")).toBeInTheDocument();
  },
};

export const Radius: Story = {
  render: () => <RadiusView />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("radius-md")).toBeInTheDocument();
  },
};

export const Shadow: Story = {
  render: () => <ShadowView />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("shadow-sm")).toBeInTheDocument();
    await expect(canvas.getByText("shadow-lg")).toBeInTheDocument();
  },
};
