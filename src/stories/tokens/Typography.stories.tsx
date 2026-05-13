import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { useEffect, useState } from "react";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/?node-id=3-1036";

const FONT_SIZES = [10, 11, 12, 13, 14, 15, 16, 18, 24, 28] as const;
const LINE_HEIGHTS = [14, 16, 18, 20, 28, 32] as const;
const FONT_WEIGHTS = [400, 700] as const;

const TYPE_STYLES: Array<{ name: string; label: string }> = [
  { name: "h1-headline", label: "H1 Headline" },
  { name: "h2-headline", label: "H2 Headline" },
  { name: "s1-subtitle", label: "S1 Subtitle" },
  { name: "s2-subtitle", label: "S2 Subtitle" },
  { name: "b1-body", label: "B1 Body" },
  { name: "b2-body", label: "B2 Body" },
  { name: "b3-body", label: "B3 Body" },
  { name: "b4-body", label: "B4 Body" },
  { name: "b5-body", label: "B5 Body" },
  { name: "c1-caption", label: "C1 Caption" },
  { name: "c2-caption", label: "C2 Caption" },
];

const SAMPLE_TEXT = "다람쥐 헌 쳇바퀴에 타고파 The quick brown fox 0123";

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

function PrimitiveRow({ varName }: { varName: string }) {
  const value = useResolved(varName);
  return (
    <div
      className="grid items-baseline gap-[var(--spacing-md)] py-[var(--spacing-xs)] border-b"
      style={{
        gridTemplateColumns: "14rem 1fr",
        borderColor: "var(--color-border-secondary)",
      }}
    >
      <code
        className="text-[var(--font-size-13)]"
        style={{ color: "var(--color-text-primary)" }}
      >
        {varName}
      </code>
      <code
        className="text-[var(--font-size-13)]"
        style={{ color: "var(--color-text-secondary)" }}
      >
        {value || "…"}
      </code>
    </div>
  );
}

function PrimitivesView() {
  return (
    <div
      className="flex flex-col gap-[var(--spacing-xl)] p-[var(--spacing-xl)]"
      style={{ backgroundColor: "var(--color-background-white)" }}
    >
      <section className="flex flex-col gap-[var(--spacing-xs)]">
        <h3
          className="text-[var(--font-size-16)] font-bold"
          style={{ color: "var(--color-text-primary)" }}
        >
          Font family
        </h3>
        <PrimitiveRow varName="--font-family-sans" />
      </section>

      <section className="flex flex-col gap-[var(--spacing-xs)]">
        <h3
          className="text-[var(--font-size-16)] font-bold"
          style={{ color: "var(--color-text-primary)" }}
        >
          Font size
        </h3>
        {FONT_SIZES.map((s) => (
          <PrimitiveRow key={s} varName={`--font-size-${s}`} />
        ))}
      </section>

      <section className="flex flex-col gap-[var(--spacing-xs)]">
        <h3
          className="text-[var(--font-size-16)] font-bold"
          style={{ color: "var(--color-text-primary)" }}
        >
          Line height
        </h3>
        {LINE_HEIGHTS.map((l) => (
          <PrimitiveRow key={l} varName={`--line-height-${l}`} />
        ))}
      </section>

      <section className="flex flex-col gap-[var(--spacing-xs)]">
        <h3
          className="text-[var(--font-size-16)] font-bold"
          style={{ color: "var(--color-text-primary)" }}
        >
          Font weight
        </h3>
        {FONT_WEIGHTS.map((w) => (
          <PrimitiveRow key={w} varName={`--font-weight-${w}`} />
        ))}
      </section>
    </div>
  );
}

function TypeSample({ name, label }: { name: string; label: string }) {
  const fontSize = useResolved(`--type-${name}-font-size`);
  const fontWeight = useResolved(`--type-${name}-font-weight`);
  const lineHeight = useResolved(`--type-${name}-line-height`);
  const letterSpacing = useResolved(`--type-${name}-letter-spacing`);

  return (
    <section
      className="grid items-baseline gap-[var(--spacing-md)] py-[var(--spacing-md)] border-b"
      style={{
        gridTemplateColumns: "12rem 1fr",
        borderColor: "var(--color-border-secondary)",
      }}
    >
      <div className="flex flex-col gap-[var(--spacing-3xs)]">
        <code
          className="text-[var(--font-size-13)] font-bold"
          style={{ color: "var(--color-text-primary)" }}
        >
          {label}
        </code>
        <code
          className="text-[var(--font-size-11)]"
          style={{ color: "var(--color-text-grey)" }}
        >
          {fontSize} / {lineHeight} · {fontWeight}
          {letterSpacing && letterSpacing !== "0" ? ` · ${letterSpacing}` : ""}
        </code>
        <code
          className="text-[var(--font-size-11)]"
          style={{ color: "var(--color-text-grey)" }}
        >
          --type-{name}-*
        </code>
      </div>
      <p
        className="m-0"
        style={{
          fontFamily: `var(--type-${name}-font-family)`,
          fontSize: `var(--type-${name}-font-size)`,
          fontWeight: `var(--type-${name}-font-weight)`,
          lineHeight: `var(--type-${name}-line-height)`,
          letterSpacing: `var(--type-${name}-letter-spacing)`,
          color: "var(--color-text-primary)",
        }}
      >
        {SAMPLE_TEXT}
      </p>
    </section>
  );
}

function SemanticView() {
  return (
    <div
      className="flex flex-col p-[var(--spacing-xl)]"
      style={{ backgroundColor: "var(--color-background-white)" }}
    >
      {TYPE_STYLES.map((t) => (
        <TypeSample key={t.name} name={t.name} label={t.label} />
      ))}
    </div>
  );
}

const meta = {
  title: "Tokens/Typography",
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "src/tokens/spacing.css의 타이포그래피 토큰(font-size/line-height/weight)과 의미론적 Type 스타일.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primitives: Story = {
  render: () => <PrimitivesView />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("--font-size-14")).toBeInTheDocument();
    await expect(canvas.getByText("--font-weight-700")).toBeInTheDocument();
  },
};

export const Semantic: Story = {
  render: () => <SemanticView />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("H1 Headline")).toBeInTheDocument();
    await expect(canvas.getByText("C2 Caption")).toBeInTheDocument();
  },
};
