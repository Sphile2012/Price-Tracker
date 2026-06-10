interface UDSLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showIcon?: boolean;
  className?: string;
}

const SIZES = {
  sm: { img: "h-8", text: "text-2xl" },
  md: { img: "h-12", text: "text-4xl" },
  lg: { img: "h-20", text: "text-7xl" },
  xl: { img: "h-32", text: "text-[9rem]" },
};

export function UDSLogo({ size = "md", showIcon = false, className = "" }: UDSLogoProps) {
  const s = SIZES[size];

  if (showIcon) {
    return (
      <div className={`flex flex-col items-start ${className}`}>
        <img
          src="/uds-logo.png"
          alt="UDS — Unisa Development Society"
          className={`${s.img} w-auto object-contain`}
        />
      </div>
    );
  }

  return (
    <span className={`font-display font-black tracking-tight leading-none ${s.text} ${className}`}>
      <span style={{ color: "#D4941A" }}>U</span>
      <span style={{ color: "#B8232A" }}>D</span>
      <span style={{ color: "#1E3A78" }}>S</span>
    </span>
  );
}
