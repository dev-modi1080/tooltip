import { Tooltip } from "@/components/Tooltip/Tooltip";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Button } from "@/components";

const TooltipPage = () => {
  const basicUsageCode = `import { Tooltip } from "@/components/Tooltip/Tooltip";
import { Button } from "@/components/Button/Button";

<Tooltip content="Tooltip on Top" position="top">
  <Button variant="outline">Top</Button>
</Tooltip>

<Tooltip content="Tooltip on Right" position="right" variant="primary">
  <Button variant="primary">Right</Button>
</Tooltip>

<Tooltip content="Tooltip on Bottom" position="bottom" variant="light">
  <Button variant="ghost">Bottom</Button>
</Tooltip>

<Tooltip content="Tooltip on Left" position="left" variant="dark">
  <Button variant="dark">Left</Button>
</Tooltip>`;

  const propsData = [
    {
      prop: "content",
      type: "React.ReactNode",
      default: "-",
      description: "The text or React node element displayed inside the tooltip popover.",
    },
    {
      prop: "position",
      type: `"top" | "bottom" | "left" | "right"`,
      default: `"top"`,
      description: "Placement direction relative to the trigger child element.",
    },
    {
      prop: "variant",
      type: `"dark" | "light" | "primary" | "outline"`,
      default: `"dark"`,
      description: "Visual style variant of the tooltip background.",
    },
    {
      prop: "delay",
      type: "number",
      default: "150",
      description: "Hover delay in milliseconds before the tooltip appears.",
    },
    {
      prop: "showArrow",
      type: "boolean",
      default: "true",
      description: "Toggles rendering of the directional arrow pointer.",
    },
    {
      prop: "children",
      type: "React.ReactNode",
      default: "-",
      description: "The target element that triggers the tooltip on hover or focus.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Tooltip</h1>
        <p className="text-xl text-gray-600">
          A contextual popup component that displays informative hover details with smooth GSAP pop animations and custom positioning.
        </p>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Positions & Variants</h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex flex-wrap items-center gap-6 p-4">
            <Tooltip content="Tooltip on Top" position="top">
              <Button variant="outline" size="sm">Hover Top</Button>
            </Tooltip>

            <Tooltip content="Tooltip on Right" position="right" variant="primary">
              <Button variant="primary" size="sm">Hover Right</Button>
            </Tooltip>

            <Tooltip content="Tooltip on Bottom" position="bottom" variant="light">
              <Button variant="ghost" size="sm">Hover Bottom</Button>
            </Tooltip>

            <Tooltip content="Tooltip on Left" position="left" variant="dark">
              <Button variant="dark" size="sm">Hover Left</Button>
            </Tooltip>
          </div>
        </ComponentDemo>

        <h2 className="text-2xl font-semibold">Custom HTML Content</h2>
        <ComponentDemo code="<Tooltip content={<span className='text-amber-300 font-bold'>⭐ Custom Badge</span>}>...">
          <div className="p-4">
            <Tooltip
              content={
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Server Online (99.9% Uptime)</span>
                </div>
              }
              position="top"
              variant="dark"
            >
              <Button variant="secondary" size="sm">System Status</Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default TooltipPage;
