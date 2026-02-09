import { LAYOUT_CONFIG } from "@/settings";

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { containerWidth } = { containerWidth: LAYOUT_CONFIG.ContainerWidth };

  return (
    <div
      className={`mx-auto px-4 ${className ?? ""}`}
      style={{ maxWidth: containerWidth, width: "100%" }}
    >
      {children}
    </div>
  );
}
