import { cn } from "@/lib/utils";

type FeatureLabelProps = {
  icon: React.ReactNode;
  text: string;
  className?: string;
};

export default function FeatureLabel({ icon, text, className }: FeatureLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[#f0ece6]/[0.12] bg-[var(--surface-elevated)] px-3 py-1 text-[11px] font-medium text-neutral-300",
        className,
      )}
    >
      {icon}
      {text}
    </div>
  );
}
