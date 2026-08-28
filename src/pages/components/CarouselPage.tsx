import { Carousel, type CarouselItem } from "@/components/Carousel/Carousel";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Button } from "@/components";

const CarouselPage = () => {
  const sampleImages: CarouselItem[] = [
    {
      id: 1,
      title: "Mountain Horizon",
      description: "Explore majestic peaks and breath-taking landscapes.",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200",
    },
    {
      id: 2,
      title: "Neon City Lights",
      description: "Vibrant nightscapes in the heart of the metropolis.",
      image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&q=80&w=1200",
    },
    {
      id: 3,
      title: "Serene Ocean Wave",
      description: "Calm tides and golden sunset reflections.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200",
    },
  ];

  const customContentItems: CarouselItem[] = [
    {
      id: 1,
      content: (
        <div className="space-y-4 max-w-md">
          <h3 className="text-3xl font-extrabold text-indigo-600">DevEase UI Kit</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Build sleek, accessible React interfaces with GSAP animations and Tailwind styling.
          </p>
          <Button variant="primary" size="sm">Get Started</Button>
        </div>
      ),
    },
    {
      id: 2,
      content: (
        <div className="space-y-4 max-w-md">
          <h3 className="text-3xl font-extrabold text-purple-600">GSAP Powered</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Fluid entrance, hover, and slide transitions out-of-the-box.
          </p>
          <Button variant="secondary" size="sm">Explore Animations</Button>
        </div>
      ),
    },
  ];

  const basicCode = `import { Carousel } from "@/components/Carousel/Carousel";

<Carousel
  items={[
    {
      title: "Mountain Horizon",
      description: "Explore majestic peaks.",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb...",
    },
    {
      title: "Neon City Lights",
      description: "Vibrant nightscapes.",
      image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390...",
    },
  ]}
  effect="slide"
  autoPlay={true}
  interval={4000}
/>`;

  const zoomCode = `import { Carousel } from "@/components/Carousel/Carousel";

<Carousel
  items={sampleImages}
  effect="zoom"
  variant="dark"
  autoPlay={false}
/>`;

  const propsData = [
    {
      prop: "items",
      type: "CarouselItem[]",
      default: "[]",
      description: "Array of slide items containing image, title, description, or custom content ReactNode.",
    },
    {
      prop: "effect",
      type: `"slide" | "fade" | "zoom"`,
      default: `"slide"`,
      description: "Transition animation style when switching between slides.",
    },
    {
      prop: "autoPlay",
      type: "boolean",
      default: "true",
      description: "Automatically cycle through slides at specified interval.",
    },
    {
      prop: "interval",
      type: "number",
      default: "4000",
      description: "Duration in milliseconds per slide when autoPlay is enabled.",
    },
    {
      prop: "showControls",
      type: "boolean",
      default: "true",
      description: "Displays previous and next arrow navigation buttons.",
    },
    {
      prop: "showIndicators",
      type: "boolean",
      default: "true",
      description: "Displays dot indicators for slide selection at the bottom.",
    },
    {
      prop: "pauseOnHover",
      type: "boolean",
      default: "true",
      description: "Pauses autoPlay cycle when user hovers over the carousel.",
    },
    {
      prop: "variant",
      type: `"default" | "dark" | "outline"`,
      default: `"default"`,
      description: "Visual container style variant.",
    },
    {
      prop: "size",
      type: `"sm" | "md" | "lg" | "full"`,
      default: `"full"`,
      description: "Container width and height constraints.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Carousel</h1>
        <p className="text-xl text-gray-600">
          A flexible slider component supporting image galleries, custom React nodes, GSAP motion transitions, and autoplay controls.
        </p>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Image Carousel (Slide Effect)</h2>
        <ComponentDemo code={basicCode}>
          <div className="w-full">
            <Carousel items={sampleImages} effect="slide" autoPlay={true} />
          </div>
        </ComponentDemo>

        <h2 className="text-2xl font-semibold">Dark Variant (Zoom Effect)</h2>
        <ComponentDemo code={zoomCode}>
          <div className="w-full">
            <Carousel items={sampleImages} effect="zoom" variant="dark" autoPlay={false} />
          </div>
        </ComponentDemo>

        <h2 className="text-2xl font-semibold">Custom React Node Content</h2>
        <ComponentDemo code="<Carousel items={customContentItems} effect='fade' />">
          <div className="w-full">
            <Carousel items={customContentItems} effect="fade" autoPlay={false} />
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

export default CarouselPage;
