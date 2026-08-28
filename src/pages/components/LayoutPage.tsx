import { Layout, Container, Grid, Flex } from "@/components/Layout/Layout";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Button } from "@/components";

const LayoutPage = () => {
  const appLayoutCode = `import { Layout } from "@/components/Layout/Layout";

<Layout direction="col" className="h-64 border rounded-xl overflow-hidden">
  <Layout.Header>
    <div className="font-bold">App Header</div>
    <Button size="sm">Action</Button>
  </Layout.Header>
  
  <Layout direction="row" className="min-h-0 flex-1">
    <Layout.Sidebar width="w-48">
      <div className="text-sm font-semibold">Sidebar Menu</div>
    </Layout.Sidebar>

    <Layout.Content>
      <div className="p-4 bg-white rounded shadow-sm">
        Main Dashboard Content
      </div>
    </Layout.Content>
  </Layout>

  <Layout.Footer>
    © 2026 DevEase UI. All rights reserved.
  </Layout.Footer>
</Layout>`;

  const gridCode = `import { Grid } from "@/components/Layout/Layout";

<Grid cols={3} gap={4}>
  <div className="p-4 bg-indigo-100 text-indigo-800 rounded-lg font-medium text-center">Col 1</div>
  <div className="p-4 bg-indigo-100 text-indigo-800 rounded-lg font-medium text-center">Col 2</div>
  <div className="p-4 bg-indigo-100 text-indigo-800 rounded-lg font-medium text-center">Col 3</div>
</Grid>`;

  const flexCode = `import { Flex } from "@/components/Layout/Layout";

<Flex justify="between" align="center" gap={4} className="p-4 border rounded-lg">
  <div className="font-bold">Flex Item 1</div>
  <div className="text-gray-500">Flex Item 2</div>
  <Button size="sm">Flex Action</Button>
</Flex>`;

  const propsData = [
    {
      prop: "direction",
      type: `"row" | "col"`,
      default: `"row"`,
      description: "Controls flex direction of the Layout wrapper container.",
    },
    {
      prop: "variant",
      type: `"default" | "white" | "dark"`,
      default: `"default"`,
      description: "Color scheme variant for the layout system background.",
    },
    {
      prop: "Layout.Header",
      type: "React.FC<{ sticky?: boolean; bordered?: boolean }>",
      default: "-",
      description: "Top navigation / header bar component.",
    },
    {
      prop: "Layout.Sidebar",
      type: "React.FC<{ width?: string; bordered?: boolean }>",
      default: "-",
      description: "Left/right sidebar column component.",
    },
    {
      prop: "Layout.Content",
      type: "React.FC",
      default: "-",
      description: "Fluid main content container component.",
    },
    {
      prop: "Layout.Footer",
      type: "React.FC<{ bordered?: boolean }>",
      default: "-",
      description: "Bottom footer section component.",
    },
    {
      prop: "Grid",
      type: "React.FC<{ cols?: 1|2|3|4|5|6|12; gap?: 2|4|6|8|10 }>",
      default: "cols: 3, gap: 4",
      description: "Responsive grid container layout utility.",
    },
    {
      prop: "Flex",
      type: "React.FC<{ direction?: 'row'|'col'; justify?: 'start'|'center'|'between'|'around'; align?: 'start'|'center'|'end' }>",
      default: "direction: 'row'",
      description: "Flexbox layout alignment and distribution helper.",
    },
    {
      prop: "Container",
      type: "React.FC<{ size?: 'sm'|'md'|'lg'|'xl'|'2xl'|'full' }>",
      default: "size: 'xl'",
      description: "Centered layout wrapper with responsive max-width constraints.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Layout System</h1>
        <p className="text-xl text-gray-600">
          A compound layout suite providing structured application shells (`Layout.Header`, `Layout.Sidebar`, `Layout.Content`, `Layout.Footer`) and responsive grid/flex helpers.
        </p>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Application Shell Layout</h2>
        <ComponentDemo code={appLayoutCode}>
          <div className="w-full border rounded-xl overflow-hidden shadow-sm bg-white dark:bg-slate-900">
            <Layout direction="col" className="min-h-0 h-80">
              <Layout.Header>
                <div className="font-bold text-lg">DevEase App</div>
                <Flex gap={2}>
                  <Button variant="ghost" size="sm">Docs</Button>
                  <Button variant="primary" size="sm">Sign In</Button>
                </Flex>
              </Layout.Header>

              <Layout direction="row" className="min-h-0 flex-1">
                <Layout.Sidebar width="w-52">
                  <div className="space-y-2 text-sm font-medium">
                    <div className="p-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 rounded">Dashboard</div>
                    <div className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded">Analytics</div>
                    <div className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded">Settings</div>
                  </div>
                </Layout.Sidebar>

                <Layout.Content className="bg-gray-50 dark:bg-slate-950">
                  <div className="p-6 bg-white dark:bg-slate-900 rounded-lg shadow-sm space-y-2">
                    <h3 className="text-lg font-bold">Welcome Back</h3>
                    <p className="text-gray-500 text-sm">
                      This is the main fluid content area automatically managed by Layout.Content.
                    </p>
                  </div>
                </Layout.Content>
              </Layout>

              <Layout.Footer>
                © 2026 DevEase UI Kit. All rights reserved.
              </Layout.Footer>
            </Layout>
          </div>
        </ComponentDemo>

        <h2 className="text-2xl font-semibold">Responsive Grid System</h2>
        <ComponentDemo code={gridCode}>
          <div className="w-full">
            <Grid cols={3} gap={4}>
              <div className="p-4 bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200 rounded-lg font-medium text-center">
                Column 1
              </div>
              <div className="p-4 bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200 rounded-lg font-medium text-center">
                Column 2
              </div>
              <div className="p-4 bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200 rounded-lg font-medium text-center">
                Column 3
              </div>
            </Grid>
          </div>
        </ComponentDemo>

        <h2 className="text-2xl font-semibold">Flex Alignment Utility</h2>
        <ComponentDemo code={flexCode}>
          <div className="w-full">
            <Flex justify="between" align="center" gap={4} className="p-4 border rounded-xl bg-white dark:bg-slate-900">
              <div>
                <h4 className="font-bold text-base">Project Status</h4>
                <p className="text-sm text-gray-500">Active - 8 Modules Completed</p>
              </div>
              <Flex gap={2}>
                <Button variant="outline" size="sm">Details</Button>
                <Button variant="primary" size="sm">Deploy</Button>
              </Flex>
            </Flex>
          </div>
        </ComponentDemo>

        <h2 className="text-2xl font-semibold">Container Max-Widths</h2>
        <ComponentDemo code="<Container size='md'>...</Container>">
          <div className="w-full bg-gray-100 dark:bg-slate-800 p-4 rounded-xl">
            <Container size="md" className="p-4 bg-white dark:bg-slate-900 rounded-lg text-center shadow-sm font-medium">
              Centered Container (max-w-screen-md)
            </Container>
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

export default LayoutPage;
