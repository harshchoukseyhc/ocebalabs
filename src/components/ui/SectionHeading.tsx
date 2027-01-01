import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleAs?: "h1" | "h2" | "h3";
  titleId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleAs: TitleTag = "h2",
  titleId,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCentered && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#C4F55C]">
          {eyebrow}
        </p>
      )}
      <TitleTag
        id={titleId}
        className="text-2xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#F5F5F0] sm:text-3xl lg:text-[2.375rem]"
      >
        {title}
      </TitleTag>
      {description && (
        <p className="mt-4 text-base leading-[1.65] text-[#A4A99B] sm:text-[1.0625rem]">
          {description}
        </p>
      )}
    </div>
  );
}
