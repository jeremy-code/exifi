import type { ComponentPropsWithRef } from "react";

import { Link as RouterLink, useMatch } from "@tanstack/react-router";
import { cn, tv } from "tailwind-variants";

import { Link } from "#components/common/Link";
import { LanguageSwitcher } from "#components/misc/LanguageSwitcher";
import { ThemeToggle } from "#components/misc/ThemeToggle";
import { focusRing } from "@exifi/ui/utils/focusRing";

import { MobileNav } from "./MobileNav";
import { getNavigationItems } from "./constants";

type NavbarProps = ComponentPropsWithRef<"header">;

const navigationMenuTriggerVariants = tv({
  base: [
    "rounded px-4 py-3 text-sm/none font-medium text-fg transition-colors select-none",
    "hover:bg-bg-muted hover:text-fg",
    "focus:bg-bg-muted focus:text-fg",
    "disabled:pointer-events-none disabled:opacity-50",
    focusRing.base,
    "focus-visible:outline-2",
  ],
  variants: {
    variant: {
      link: "block no-underline", // Defaults to inline
      trigger: "flex items-center justify-between gap-0.5",
    },
  },
  defaultVariants: { variant: "link" },
});

const Navbar = ({ className, ...props }: NavbarProps) => {
  const appMatch = useMatch({ from: "/_app", shouldThrow: false });
  return (
    <header
      className={cn(
        "sticky inset-x-0 top-0 z-60 h-(--navbar-height) border-b bg-bg",
        className,
      )}
      {...props}
    >
      <div className="container flex h-full items-center justify-between">
        <Link className="flex items-center gap-1 font-semibold" to="/">
          <img alt="" width="32" height="32" src="/favicon.svg" />
          exifi
        </Link>
        <div className="flex items-center gap-3">
          <nav className="relative z-10 flex grow justify-center max-sm:hidden">
            <ul className="flex justify-center gap-2 rounded-md p-1">
              {getNavigationItems().map((item) => (
                <li key={item.to}>
                  <RouterLink
                    className={navigationMenuTriggerVariants({
                      variant: "trigger",
                    })}
                    to={item.to}
                  >
                    {item.name}
                  </RouterLink>
                </li>
              ))}
            </ul>
          </nav>
          {/**
           * Since localization strategy is URL, language switcher implicitly
           * redirects with hard reload. Hence, only display in static pages to
           * prevent data loss.
           */}
          {appMatch === undefined ? <LanguageSwitcher /> : null}
          <ThemeToggle size="lg" />
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export { Navbar, type NavbarProps, navigationMenuTriggerVariants };
