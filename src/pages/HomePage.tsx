import { useNavigate } from "react-router";
import { Button } from "@/components/Button/Button";
import { Card } from "@/components/Card/Card";
import { ArrowRight, Sparkles } from "lucide-react";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-6 text-center space-y-12 max-w-5xl mx-auto">
      {/* Hero Header */}
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-sm font-semibold border border-indigo-200 dark:border-indigo-800">
          <Sparkles size={16} /> DevEase UI v1.0.6 Released
        </div>

        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white max-w-3xl leading-tight">
          Build sleek, animated React interfaces effortless.
        </h1>

        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          A production-ready React & TypeScript UI library packed with GSAP motion effects, Tailwind CSS styling, and Radix UI accessibility.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Button
            variant="primary"
            size="lg"
            hoverAnimation="scale"
            onClick={() => navigate("/components/button")}
            className="flex items-center gap-2"
          >
            Explore Components <ArrowRight size={18} />
          </Button>
          <Button
            variant="outline"
            size="lg"
            hoverAnimation="jiggle"
            onClick={() => navigate("/components/carousel")}
          >
            Try Carousel & Tooltips
          </Button>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pt-8 text-left">
        <Card
          title="GSAP Powered Motion"
          description="Built-in entrance animations, floating 3D tilt effects, and fluid micro-interactions for buttons, cards, and tooltips."
          variant="light"
          size="md"
        />

        <Card
          title="Fully Type-Safe"
          description="Written in 100% TypeScript with strict prop declarations, CVA variant options, and Radix Slot polymorphism."
          variant="light"
          size="md"
        />

        <Card
          title="Customizable & Accessible"
          description="Styled with Tailwind CSS v4 and designed following WAI-ARIA guidelines for seamless dark mode and custom themes."
          variant="light"
          size="md"
        />
      </div>
    </div>
  );
};

export default HomePage;
