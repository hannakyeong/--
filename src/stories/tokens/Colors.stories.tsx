import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { useEffect, useState } from "react";

const FIGMA_URL =
  "https://www.figma.com/design/ZYy4TzBoIUp54lgtWz98iF/?node-id=3-1036";

const PRIMITIVE_SCALES: Array<{ name: string; steps: number[] }> = [
  { name: "primary", steps: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { name: "yellow", steps: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { name: "blue", steps: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { name: "green", steps: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { name: "grey", steps: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] },
];

const ALPHA_SCALES: Array<{ name: "white" | "black"; steps: number[] }> = [
  { name: "white", steps: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100] },
  { name: "black", steps: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100] },
];

const SEMANTIC_GROUPS: Array<{ label: string; tokens: string[] }> = [
  {
    label: "Text",
    tokens: [
      "text-primary",
      "text-secondary",
      "text-grey",
      "text-inverse",
      "text-recommend",
      "text-footer-link",
      "text-footer-caption",
    ],
  },
  {
    label: "Background",
    tokens: [
      "background-white",
      "background-grey",
      "background-active",
      "background-pressed",
      "background-recommend",
      "background-pick",
      "background-update",
      "background-primary-btn",
      "background-secondary-btn",
      "background-footer",
      "background-divider",
      "background-pagenation",
    ],
  },
  {
    label: "Border",
    tokens: ["border-primary", "border-secondary", "border-focus"],
  },
  {
    label: "Icon",
    tokens: ["icon-grey", "icon-light-grey"],
  },
];

function useResolvedColor(varName: string) {
  const [resolved, setResolved] = useState("");
  useEffect(() => {
    const value = getComputedStyle(document.documentElement)
      .getPropertyValue(varName)
      .trim();
    setResolved(value);
  }, [varName]);
  return resolved;
}

function Swatch({
  varName,
  label,
  reference,
  checkered,
}: {
  varName: string;
  label: string;
  reference?: string;
  checkered?: boolean;
}) {
  const value = useResolvedColor(varName);
  return (
    <div className="flex flex-col gap-[var(--spacing-xxs)] min-w-[8rem]">
      <div
        className="h-20 w-full rounded-[var(--radius-sm)] border"
        style={{
          backgroundColor: `var(${varName})`,
          borderColor: "var(--color-border-secondary)",
          backgroundImage: checkered
            ? "linear-gradient(45deg, var(--primitive-grey-200) 25%, transparent 25%), linear-gradient(-45deg, var(--primitive-grey-200) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--primitive-grey-200) 75%), linear-gradient(-45deg, transparent 75%, var(--primitive-grey-200) 75%)"
            : undefined,
          backgroundSize: checkered ? "12px 12px" : undefined,
          backgroundPosition: checkered
            ? "0 0, 0 6px, 6px -6px, -6px 0px"
            : undefined,
        }}
      />
      <div className="flex flex-col gap-[2px]">
        <code
          className="text-[var(--font-size-12)]"
          style={{ color: "var(--color-text-primary)" }}
        >
          {label}
        </code>
        {reference ? (
          <code
            className="text-[var(--font-size-11)]"
            style={{ color: "var(--color-text-secondary)" }}
          >
            → {reference}
          </code>
        ) : null}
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

function ScaleRow({
  title,
  swatches,
  checkered,
}: {
  title: string;
  swatches: Array<{ varName: string; label: string }>;
  checkered?: boolean;
}) {
  return (
    <section className="flex flex-col gap-[var(--spacing-sm)]">
      <h3
        className="text-[var(--font-size-16)] font-bold capitalize"
        style={{ color: "var(--color-text-primary)" }}
      >
        {title}
      </h3>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-[var(--spacing-md)]">
        {swatches.map((s) => (
          <Swatch
            key={s.varName}
            varName={s.varName}
            label={s.label}
            checkered={checkered}
          />
        ))}
      </div>
    </section>
  );
}

function PrimitivesView() {
  return (
    <div
      className="flex flex-col gap-[var(--spacing-2xl)] p-[var(--spacing-xl)]"
      style={{ backgroundColor: "var(--color-background-white)" }}
    >
      {PRIMITIVE_SCALES.map((scale) => (
        <ScaleRow
          key={scale.name}
          title={scale.name}
          swatches={scale.steps.map((step) => ({
            varName: `--primitive-${scale.name}-${step}`,
            label: `${scale.name}-${step}`,
          }))}
        />
      ))}
      {ALPHA_SCALES.map((scale) => (
        <ScaleRow
          key={scale.name}
          title={`${scale.name} (alpha)`}
          checkered
          swatches={scale.steps.map((step) => ({
            varName: `--primitive-${scale.name}-${step}`,
            label: `${scale.name}-${step}`,
          }))}
        />
      ))}
    </div>
  );
}

function SemanticView() {
  return (
    <div
      className="flex flex-col gap-[var(--spacing-2xl)] p-[var(--spacing-xl)]"
      style={{ backgroundColor: "var(--color-background-white)" }}
    >
      {SEMANTIC_GROUPS.map((group) => (
        <section
          key={group.label}
          className="flex flex-col gap-[var(--spacing-sm)]"
        >
          <h3
            className="text-[var(--font-size-16)] font-bold"
            style={{ color: "var(--color-text-primary)" }}
          >
            {group.label}
          </h3>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-[var(--spacing-md)]">
            {group.tokens.map((tokenName) => (
              <Swatch
                key={tokenName}
                varName={`--color-${tokenName}`}
                label={`color-${tokenName}`}
                checkered={
                  tokenName.includes("divider") ||
                  tokenName.includes("pagenation")
                }
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const meta = {
  title: "Tokens/Colors",
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "src/tokens/colors.css에 정의된 색상 토큰 카탈로그. Primitive 스케일과 그 위의 Semantic 매핑을 시각화합니다.",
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
    await expect(canvas.getByText("primary-500")).toBeInTheDocument();
    await expect(canvas.getByText("grey-900")).toBeInTheDocument();
  },
};

export const Semantic: Story = {
  render: () => <SemanticView />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("color-text-primary")).toBeInTheDocument();
    await expect(
      canvas.getByText("color-background-active"),
    ).toBeInTheDocument();
  },
};
