import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

// --- Layout Base Component ---
const layoutVariants = cva("flex w-full min-h-screen text-gray-900 dark:text-gray-100", {
  variants: {
    direction: {
      row: "flex-row",
      col: "flex-col",
    },
    variant: {
      default: "bg-gray-50 dark:bg-slate-950",
      white: "bg-white text-gray-900",
      dark: "bg-slate-900 text-white",
    },
  },
  defaultVariants: {
    direction: "row",
    variant: "default",
  },
});

export interface LayoutProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof layoutVariants> {
  children: React.ReactNode;
}

const LayoutBase = React.forwardRef<HTMLDivElement, LayoutProps>(
  ({ direction, variant, className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(layoutVariants({ direction, variant }), className)}
      {...props}
    >
      {children}
    </div>
  )
);
LayoutBase.displayName = "Layout";

// --- Header Subcomponent ---
export interface LayoutHeaderProps extends React.HTMLAttributes<HTMLElement> {
  sticky?: boolean;
  bordered?: boolean;
  children: React.ReactNode;
}

const Header = React.forwardRef<HTMLElement, LayoutHeaderProps>(
  ({ sticky = false, bordered = true, className, children, ...props }, ref) => (
    <header
      ref={ref}
      className={cn(
        "w-full px-6 py-4 flex items-center justify-between bg-white dark:bg-slate-900 text-gray-900 dark:text-white transition-all z-30",
        sticky && "sticky top-0 shadow-sm backdrop-blur-md bg-white/90 dark:bg-slate-900/90",
        bordered && "border-b border-gray-200 dark:border-slate-800",
        className
      )}
      {...props}
    >
      {children}
    </header>
  )
);
Header.displayName = "Layout.Header";

// --- Sidebar Subcomponent ---
export interface LayoutSidebarProps extends React.HTMLAttributes<HTMLElement> {
  width?: string;
  bordered?: boolean;
  children: React.ReactNode;
}

const Sidebar = React.forwardRef<HTMLElement, LayoutSidebarProps>(
  ({ width = "w-64", bordered = true, className, children, ...props }, ref) => (
    <aside
      ref={ref}
      className={cn(
        "flex flex-col shrink-0 p-4 bg-white dark:bg-slate-900 text-gray-900 dark:text-white transition-all",
        width,
        bordered && "border-r border-gray-200 dark:border-slate-800",
        className
      )}
      {...props}
    >
      {children}
    </aside>
  )
);
Sidebar.displayName = "Layout.Sidebar";

// --- Content Subcomponent ---
export interface LayoutContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const Content = React.forwardRef<HTMLDivElement, LayoutContentProps>(
  ({ className, children, ...props }, ref) => (
    <main
      ref={ref}
      className={cn("flex-1 p-6 overflow-y-auto w-full", className)}
      {...props}
    >
      {children}
    </main>
  )
);
Content.displayName = "Layout.Content";

// --- Footer Subcomponent ---
export interface LayoutFooterProps extends React.HTMLAttributes<HTMLElement> {
  bordered?: boolean;
  children: React.ReactNode;
}

const Footer = React.forwardRef<HTMLElement, LayoutFooterProps>(
  ({ bordered = true, className, children, ...props }, ref) => (
    <footer
      ref={ref}
      className={cn(
        "w-full px-6 py-4 text-center text-sm text-gray-500 bg-white dark:bg-slate-900 dark:text-gray-400",
        bordered && "border-t border-gray-200 dark:border-slate-800",
        className
      )}
      {...props}
    >
      {children}
    </footer>
  )
);
Footer.displayName = "Layout.Footer";

// --- Container Component ---
const containerVariants = cva("mx-auto w-full px-4 sm:px-6 lg:px-8", {
  variants: {
    size: {
      sm: "max-w-screen-sm",
      md: "max-w-screen-md",
      lg: "max-w-screen-lg",
      xl: "max-w-screen-xl",
      "2xl": "max-w-screen-2xl",
      full: "max-w-full",
    },
  },
  defaultVariants: {
    size: "xl",
  },
});

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {
  children: React.ReactNode;
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ size, className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(containerVariants({ size }), className)}
      {...props}
    >
      {children}
    </div>
  )
);
Container.displayName = "Container";

// --- Grid Component ---
export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
  gap?: 2 | 4 | 6 | 8 | 10;
  children: React.ReactNode;
}

export const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  ({ cols = 3, gap = 4, className, children, ...props }, ref) => {
    const colClasses = {
      1: "grid-cols-1",
      2: "grid-cols-1 md:grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
      4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
      5: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
      6: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
      12: "grid-cols-12",
    };

    const gapClasses = {
      2: "gap-2",
      4: "gap-4",
      6: "gap-6",
      8: "gap-8",
      10: "gap-10",
    };

    return (
      <div
        ref={ref}
        className={cn("grid", colClasses[cols], gapClasses[gap], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Grid.displayName = "Grid";

// --- Flex Component ---
export interface FlexProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "row" | "col";
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between" | "around";
  gap?: 2 | 4 | 6 | 8;
  wrap?: boolean;
  children: React.ReactNode;
}

export const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
  (
    {
      direction = "row",
      align = "center",
      justify = "start",
      gap = 4,
      wrap = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const alignClasses = {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
    };

    const justifyClasses = {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
      around: "justify-around",
    };

    const gapClasses = {
      2: "gap-2",
      4: "gap-4",
      6: "gap-6",
      8: "gap-8",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "flex",
          direction === "col" ? "flex-col" : "flex-row",
          alignClasses[align],
          justifyClasses[justify],
          gapClasses[gap],
          wrap && "flex-wrap",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Flex.displayName = "Flex";

// Export compound Layout component
export const Layout = Object.assign(LayoutBase, {
  Header,
  Sidebar,
  Content,
  Footer,
});
