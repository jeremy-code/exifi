import { Languages } from "lucide-react";

import { getLocale, isLocale, locales, setLocale } from "#paraglide/runtime";
import { Button } from "@exifi/ui/components/Button";
import { MenuTrigger, Menu, MenuItem } from "@exifi/ui/components/Menu";

const localeDisplayNames = locales.map(
  (locale) =>
    [
      locale,
      new Intl.DisplayNames([locale], {
        type: "language",
      }).of(locale) ?? locale,
    ] as const,
);
const currLocaleDisplayName =
  localeDisplayNames.find(([locale]) => locale === getLocale())?.[1] ??
  getLocale();

const LanguageSwitcher = () => {
  const currLocale = getLocale();

  return (
    <MenuTrigger>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={currLocaleDisplayName}
      >
        <Languages className="size-4" />
      </Button>
      <Menu
        selectionMode="single"
        disallowEmptySelection
        selectedKeys={[currLocale]}
        onSelectionChange={async ([locale]) => {
          if (isLocale(locale)) {
            await setLocale(locale);
          }
        }}
      >
        {localeDisplayNames.map(([locale, localeDisplayName]) => (
          <MenuItem key={locale} id={locale} className="capitalize">
            {localeDisplayName}
          </MenuItem>
        ))}
      </Menu>
    </MenuTrigger>
  );
};

export { LanguageSwitcher };
