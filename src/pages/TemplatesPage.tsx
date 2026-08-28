import { useState } from "react";
import { Button } from "@/components/Button/Button";
import { Card } from "@/components/Card/Card";
import { Input } from "@/components/Input/Input";
import { Tooltip } from "@/components/Tooltip/Tooltip";
import { Layout, Grid, Flex } from "@/components/Layout/Layout";
import { Carousel } from "@/components/Carousel/Carousel";
import { Modal } from "@/components/Modal/Modal";
import ComponentDemo from "./ComponentsDemo";
import { LayoutTemplate, Check, Copy } from "lucide-react";

const TemplatesPage = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const dashboardCode = `import { Layout, Grid, Flex, Card, Button } from "dev-ease-ui";

<Layout direction="col" className="min-h-screen">
  <Layout.Header>
    <h2 className="font-bold text-lg">Analytics Dashboard</h2>
    <Button size="sm">Export Report</Button>
  </Layout.Header>
  
  <Layout direction="row" className="flex-1">
    <Layout.Sidebar width="w-60">
      <nav className="space-y-2">
        <div className="p-2 bg-indigo-50 font-semibold text-indigo-600 rounded">Overview</div>
        <div className="p-2 hover:bg-gray-100 rounded">Transactions</div>
        <div className="p-2 hover:bg-gray-100 rounded">Settings</div>
      </nav>
    </Layout.Sidebar>

    <Layout.Content>
      <Grid cols={3} gap={4}>
        <Card title="$48,290" description="Total Revenue (+14% vs last month)" variant="light" />
        <Card title="1,420" description="Active Users (+8% vs last month)" variant="light" />
        <Card title="99.9%" description="System Uptime (0 outages)" variant="light" />
      </Grid>
    </Layout.Content>
  </Layout>
</Layout>`;

  const heroTemplateCode = `import { Carousel, Button, Container } from "dev-ease-ui";

<Container size="lg" className="space-y-8 py-12 text-center">
  <Carousel
    items={[
      { title: "Next-Gen UI Components", description: "Build modern web apps faster.", image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" },
      { title: "GSAP Micro-Interactions", description: "Smooth 60fps physics & motion.", image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390" }
    ]}
    effect="zoom"
  />
  <Button variant="primary" size="lg">Explore Collection</Button>
</Container>`;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-sm font-semibold border border-indigo-200 dark:border-indigo-800">
          <LayoutTemplate size={16} /> Ready-to-Use UI Templates
        </div>

        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">
          Production UI Templates & Layouts
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Copy and paste pre-built responsive dashboard layouts, landing page heroes, and interactive forms built with DevEase UI.
        </p>
      </div>

      {/* Template 1: Dashboard */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">1. Admin Dashboard Shell</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleCopyCode("dash", dashboardCode)}
            className="flex items-center gap-1.5"
          >
            {copiedId === "dash" ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
            {copiedId === "dash" ? "Copied!" : "Copy Template Code"}
          </Button>
        </div>

        <ComponentDemo code={dashboardCode}>
          <div className="w-full border rounded-xl overflow-hidden shadow-sm bg-white dark:bg-slate-900">
            <Layout direction="col" className="min-h-0 h-80">
              <Layout.Header>
                <div className="font-bold text-lg">Analytics Dashboard</div>
                <Flex gap={2}>
                  <Tooltip content="Quick Settings" position="left">
                    <Button variant="outline" size="sm">Settings</Button>
                  </Tooltip>
                  <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>New Entry</Button>
                </Flex>
              </Layout.Header>

              <Layout direction="row" className="min-h-0 flex-1">
                <Layout.Sidebar width="w-52">
                  <div className="space-y-2 text-sm font-medium">
                    <div className="p-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 rounded">Overview</div>
                    <div className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded">Transactions</div>
                    <div className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded">Reports</div>
                  </div>
                </Layout.Sidebar>

                <Layout.Content className="bg-gray-50 dark:bg-slate-950">
                  <Grid cols={3} gap={4}>
                    <Card title="$48,290" description="Total Revenue (+14%)" variant="light" size="sm" />
                    <Card title="1,420" description="Active Users (+8%)" variant="light" size="sm" />
                    <Card title="99.9%" description="System Uptime" variant="light" size="sm" />
                  </Grid>
                </Layout.Content>
              </Layout>
            </Layout>
          </div>
        </ComponentDemo>
      </section>

      {/* Template 2: Hero Carousel */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">2. Landing Page Hero Carousel</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleCopyCode("hero", heroTemplateCode)}
            className="flex items-center gap-1.5"
          >
            {copiedId === "hero" ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
            {copiedId === "hero" ? "Copied!" : "Copy Template Code"}
          </Button>
        </div>

        <ComponentDemo code={heroTemplateCode}>
          <div className="w-full">
            <Carousel
              items={[
                {
                  title: "Next-Gen UI Components",
                  description: "Build modern web apps faster with DevEase UI.",
                  image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200",
                },
                {
                  title: "GSAP Micro-Interactions",
                  description: "Smooth 60fps physics & motion transitions out of the box.",
                  image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&q=80&w=1200",
                },
              ]}
              effect="zoom"
              size="full"
            />
          </div>
        </ComponentDemo>
      </section>

      {/* Modal inside template demo */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Project Entry">
        <div className="space-y-4">
          <Input label="Project Name" placeholder="My New App" />
          <Input label="Description" placeholder="Enter brief overview" />
        </div>
      </Modal>
    </div>
  );
};

export default TemplatesPage;
