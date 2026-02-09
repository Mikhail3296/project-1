import { LAYOUT_CONFIG } from "@/settings";

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ContainerWidth = "1440px" } = LAYOUT_CONFIG;

  const ContainerWidthClasses = `width-[${ContainerWidth}] max-width-[100%]`;
  return (
    <div
      className={`Container mx-auto px-4 ${ContainerWidthClasses} ${className}`}
    >
      {children}
    </div>
  );
}
