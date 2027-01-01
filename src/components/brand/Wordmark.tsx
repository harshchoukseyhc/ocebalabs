import { Logo, type LogoTheme } from "@/components/brand/Logo";

interface WordmarkProps {
  href?: string;
  className?: string;
  showMark?: boolean;
  theme?: LogoTheme;
}

/**
 * Standalone official Oceba Labs symbol mark.
 */
export function OcebaLogoMark({
  className,
  size = 36,
  theme = "dark",
}: {
  className?: string;
  size?: number;
  theme?: LogoTheme;
}) {
  const mappedSize =
    size >= 60 ? "xl" : size >= 46 ? "lg" : size >= 34 ? "md" : "sm";

  return (
    <Logo
      variant="mark"
      size={mappedSize}
      theme={theme}
      className={className}
    />
  );
}

/**
 * Official Oceba Labs horizontal logo lockup with wordmark.
 */
export function OcebaLogoLockup({
  size = "md",
  theme = "dark",
  className,
}: {
  size?: "md" | "lg";
  theme?: LogoTheme;
  className?: string;
}) {
  return (
    <Logo
      variant="full"
      size={size === "lg" ? "xl" : "md"}
      theme={theme}
      subtitle="Web2 · AI · Web3"
      className={className}
    />
  );
}

/**
 * Primary Oceba Labs navbar and footer logo with wordmark.
 */
export function Wordmark({
  href = "/",
  className,
  showMark = true,
  theme = "dark",
}: WordmarkProps) {
  return (
    <Logo
      variant="full"
      size="sm"
      theme={theme}
      href={href || null}
      showMark={showMark}
      priority
      className={className}
    />
  );
}
