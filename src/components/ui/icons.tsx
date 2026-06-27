import {
  Scissors,
  Crown,
  Palette,
  Sparkles,
  Droplets,
  type LucideProps,
} from 'lucide-react';

/** Custom razor icon (Lucide has no razor/beard), drawn to match Lucide's stroke style. */
function Razor(props: LucideProps) {
  const { size = 24, ...rest } = props;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      <path d="M14 4l6 6" />
      <path d="M4 14l4 4" />
      <path d="M14 4 4 14l3 3a4 4 0 0 0 5.66 0L20 9.66a4 4 0 0 0 0-5.66Z" />
      <path d="m9 9 6 6" />
    </svg>
  );
}

export const SERVICE_ICONS: Record<string, React.ComponentType<LucideProps>> = {
  scissors: Scissors,
  razor: Razor,
  crown: Crown,
  palette: Palette,
  treatment: Droplets,
};

export function ServiceIcon({
  name,
  className,
  size = 24,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const Icon = SERVICE_ICONS[name] ?? Sparkles;
  return <Icon className={className} size={size} />;
}
