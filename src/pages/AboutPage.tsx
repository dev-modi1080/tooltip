import { Button } from "@/components/Button/Button";
import { Card } from "@/components/Card/Card";
import { Sparkles, Code } from "lucide-react";
import { useNavigate } from "react-router";

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      {/* Header Banner */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-sm font-semibold border border-indigo-200 dark:border-indigo-800">
          <Sparkles size={16} /> About DevEase UI
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
          A Modern React UI Library
        </h1>

        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          DevEase UI (`dev-ease-ui`) is designed to speed up frontend development by providing high-performance, accessible, and animated UI components out of the box.
        </p>
      </div>

      {/* Package Specs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          title="⚡ Motion & Animation System"
          description="Integrated GSAP motion engine powers entrance animations, hover physics, 3D tilt effects, slide transitions, and interactive spring physics."
          variant="light"
          size="md"
        />

        <Card
          title="🛡️ 100% Type-Safe TypeScript"
          description="Built strictly with TypeScript, exportable interface types, Class Variance Authority (CVA), and Radix UI Slot polymorphism."
          variant="light"
          size="md"
        />

        <Card
          title="🎨 Tailwind CSS v4 Ready"
          description="Fully styled with Tailwind CSS v4, supporting seamless dark mode toggling, custom color palettes, and responsive design."
          variant="light"
          size="md"
        />

        <Card
          title="📦 Lightweight & Modular"
          description="Tree-shakeable exports allow you to import individual components without bloating your application bundle size."
          variant="light"
          size="md"
        />
      </div>

      {/* Installation Code Section */}
      <section className="space-y-4 p-6 bg-slate-900 text-white rounded-xl shadow-lg">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Code size={20} className="text-indigo-400" /> Quick Installation
        </h2>
        <div className="bg-slate-950 p-4 rounded-lg font-mono text-sm text-indigo-300 border border-slate-800 flex justify-between items-center overflow-x-auto">
          <code>npm install dev-ease-ui</code>
          <span className="text-xs text-gray-500">v1.0.6</span>
        </div>
      </section>

      {/* Call to Action */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-6 bg-indigo-600 text-white rounded-xl shadow-md gap-4">
        <div>
          <h3 className="text-xl font-bold">Ready to build your next app?</h3>
          <p className="text-sm text-indigo-100">Explore the interactive component library docs now.</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/components/button")}
          className="bg-white text-indigo-600 hover:bg-indigo-50 font-bold"
        >
          View Component Docs
        </Button>
      </div>

      <div className="text-center text-sm text-gray-500 dark:text-gray-400">
        © 2026 DevEase UI. Released under MIT License.
      </div>
    </div>
  );
};

export default AboutPage;
