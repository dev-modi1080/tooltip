import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import Navbar from "@/components/Personal/Navbar";

const NavbarPage = () => {
  const usageCode = `import Navbar from "@/components/Personal/Navbar";

<Navbar />`;

  const propsData = [
    {
      prop: "search",
      type: "boolean",
      default: "true",
      description: "Includes interactive component quick search bar with instant dropdown navigation.",
    },
    {
      prop: "themeToggle",
      type: "boolean",
      default: "true",
      description: "Integrated Redux dark/light mode switcher with local storage persistence.",
    },
    {
      prop: "responsive",
      type: "boolean",
      default: "true",
      description: "Mobile hamburger menu drawer for responsive screen support.",
    },
    {
      prop: "brandLogo",
      type: "React.ReactNode",
      default: "<Sparkles /> EaseUI",
      description: "Brand identity logo with direct navigation home.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Navbar</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          The Navbar component provides a responsive top header bar with brand identity, interactive component search, mobile drawer, and dark mode toggling.
        </p>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Live Preview</h2>
        <ComponentDemo code={usageCode}>
          <div className="w-full border rounded-xl overflow-hidden shadow-sm bg-white dark:bg-slate-900">
            <Navbar />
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

export default NavbarPage;
