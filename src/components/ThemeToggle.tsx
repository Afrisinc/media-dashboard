import { Check, Monitor, Moon, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

type ThemeChoice = "light" | "dark" | "system";

const THEME_OPTIONS: { value: ThemeChoice; label: string; icon: LucideIcon }[] =
  [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ];

interface ThemeToggleProps {
  /**
   * "menu" is the icon button with a dropdown. "inline" lays the three choices
   * out as a row for the mobile menu, which sits on an inverted surface where
   * a popover would open inside an already-open menu.
   */
  variant?: "menu" | "inline";
  className?: string;
}

export function ThemeToggle({ variant = "menu", className }: ThemeToggleProps) {
  const { setTheme, theme } = useTheme();
  const current: ThemeChoice =
    theme === "light" || theme === "dark" ? theme : "system";
  const currentLabel =
    THEME_OPTIONS.find((option) => option.value === current)?.label ?? "System";

  if (variant === "inline") {
    return (
      <div
        role="radiogroup"
        aria-label="Theme"
        className={cn(
          "inline-flex items-center gap-1 rounded-full border border-background/20 p-1",
          className,
        )}
      >
        {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
          const selected = value === current;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={label}
              title={label}
              onClick={() => setTheme(value)}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                selected
                  ? "bg-background/15 text-background"
                  : "text-background/55 hover:bg-background/10 hover:text-background",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn("h-9 w-9", className)}
          aria-label={`Theme: ${currentLabel}. Change theme`}
          title="Change theme"
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[10rem] bg-popover">
        <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">
          Theme
        </DropdownMenuLabel>
        {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
          const selected = value === current;
          return (
            <DropdownMenuItem
              key={value}
              role="menuitemradio"
              aria-checked={selected}
              onClick={() => setTheme(value)}
              className={cn(
                "cursor-pointer gap-2.5 focus:bg-muted focus:text-foreground",
                selected ? "font-medium text-foreground" : "text-ink-b",
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4",
                  selected ? "text-primary" : "text-muted-foreground",
                )}
                aria-hidden
              />
              {label}
              {selected && (
                <Check className="ml-auto h-4 w-4 text-primary" aria-hidden />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
