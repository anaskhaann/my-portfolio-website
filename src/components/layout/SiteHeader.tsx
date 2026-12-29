"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ArrowUpRight, ChevronDown, Download, LayoutDashboard, Menu, PencilRuler, Search } from "lucide-react";
import { Collapsible, DropdownMenu } from "radix-ui";
import { extras, siteConfig } from "@/content/site";
import { openPalette } from "@/lib/palette";
import CommandMenu from "@/components/command/CommandMenu";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Render a same-size placeholder until mounted: resolvedTheme is undefined
  // on the server, and rendering the toggler early would hydrate a different
  // icon (Moon vs Sun) than the server sent.
  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className={`inline-block h-9 w-9 rounded-full border border-border bg-secondary ${className}`}
      />
    );
  }

  return (
    <AnimatedThemeToggler
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      onThemeChange={(t) => setTheme(t)}
      variant="circle"
      duration={300}
      aria-label="Toggle theme"
      className={`rounded-full border border-border bg-secondary p-2 transition-all duration-300 hover:bg-muted ${className}`}
    />
  );
}

const extraIcons: Record<string, typeof LayoutDashboard> = {
  Glance: LayoutDashboard,
  Excalidraw: PencilRuler,
};

function ExtraLinks({ mobile = false }: { mobile?: boolean }) {
  const Item = mobile ? SheetClose : DropdownMenu.Item;
  return (
    <>
      <p className="px-3 py-2 text-[11px] uppercase tracking-wider text-muted-foreground">
        Self-hosted
      </p>
      {extras.map(({ name, href, description }) => {
        const Icon = extraIcons[name];
        return (
          <Item key={href} asChild>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm outline-none hover:bg-muted focus-visible:bg-muted data-highlighted:bg-muted"
            >
              {Icon && <Icon className="size-4" />}
              <span>
                {name}
                <span className="block text-xs text-muted-foreground">{description}</span>
              </span>
              <ArrowUpRight className="ml-auto size-4 text-muted-foreground" />
            </a>
          </Item>
        );
      })}
    </>
  );
}

const extrasLabel = (
  <>
    Extras
    <ChevronDown className="size-4 motion-safe:transition-transform motion-safe:duration-150 group-data-[state=open]:rotate-180" />
  </>
);

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 cursor-pointer whitespace-nowrap text-3xl font-bold tracking-wide text-foreground"
          aria-label="Mohd Anas — home (/A\)"
        >
          /A\
        </Link>
        <nav
          className="hidden items-center gap-3 font-normal md:flex"
          aria-label="Primary"
        >
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="group relative text-foreground/80 transition-colors duration-150 hover:text-foreground"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-foreground/40 transition-transform duration-150 group-hover:scale-x-100" />
            </Link>
          ))}
          <CommandMenu />
          <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger className="group inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 font-mono text-sm hover:bg-muted data-[state=open]:bg-muted">
              {extrasLabel}
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                className="z-50 w-68 origin-top-right rounded-xl border border-border bg-background p-1.5 font-mono text-foreground shadow-md motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-97 motion-safe:duration-[160ms]"
              >
                <ExtraLinks />
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border-0 bg-foreground px-4 py-2 text-sm font-normal text-background transition-opacity duration-150 hover:opacity-90 active:scale-[0.97]"
          >
            <Download className="h-4 w-4" />
            Resume
          </a>
          <ThemeToggle />
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <button type="button" className="p-2" aria-label="Toggle menu">
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" aria-label="Mobile">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile">
                <SheetClose asChild>
                  <Link
                    href="/"
                    aria-current={pathname === "/" ? "page" : undefined}
                    className="rounded-md px-3 py-2 font-normal text-foreground/80 hover:bg-muted hover:text-foreground"
                  >
                    Home
                  </Link>
                </SheetClose>
                {siteConfig.navigation.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={
                        pathname === item.href ? "page" : undefined
                      }
                      className="rounded-md px-3 py-2 font-normal text-foreground/80 hover:bg-muted hover:text-foreground"
                    >
                      {item.name}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <button
                    type="button"
                    onClick={openPalette}
                    className="flex items-center gap-2 rounded-md px-3 py-2 font-normal text-foreground/80 hover:bg-muted hover:text-foreground"
                  >
                    <Search className="h-4 w-4" />
                    Search
                    <kbd className="rounded border border-border bg-background px-1 font-mono text-[10px]">
                      ⌘K
                    </kbd>
                  </button>
                </SheetClose>
                <Collapsible.Root className="font-mono">
                  <Collapsible.Trigger className="group flex w-full items-center justify-between rounded-md px-3 py-2 hover:bg-muted">
                    {extrasLabel}
                  </Collapsible.Trigger>
                  <Collapsible.Content>
                    <ExtraLinks mobile />
                  </Collapsible.Content>
                </Collapsible.Root>
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-1 ml-3 mt-4 inline-flex w-fit items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-normal text-background hover:opacity-90"
                >
                  <Download className="h-4 w-4" />
                  Resume
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
