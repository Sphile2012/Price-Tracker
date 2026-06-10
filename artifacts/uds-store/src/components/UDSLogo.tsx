interface UDSLogoProps {
  className?: string;
  letterClassName?: string;
}

export function UDSLogo({ className = "", letterClassName = "" }: UDSLogoProps) {
  return (
    <span className={`font-display font-black tracking-tighter ${className}`}>
      <span className={`text-[#F97316] ${letterClassName}`}>U</span>
      <span className={`text-[#F97316] ${letterClassName}`}>D</span>
      <span className={`text-[#3B82F6] ${letterClassName}`}>S</span>
    </span>
  );
}
