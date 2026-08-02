type IconProps = { className?: string };

export function MapIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="6" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="18" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M7.8 7.2 10.4 16M16.2 7.2 13.6 16M8.2 6h7.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3l1.8 5.3L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.7L12 3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InterfaceIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="5" width="16" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 9h16" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="6.6" cy="7" r="0.6" fill="currentColor" />
      <circle cx="8.6" cy="7" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function SystemsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <ellipse cx="12" cy="6" rx="6.5" ry="2.4" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5.5 6v5.2c0 1.3 2.9 2.4 6.5 2.4s6.5-1.1 6.5-2.4V6M5.5 11.2V16c0 1.3 2.9 2.4 6.5 2.4s6.5-1.1 6.5-2.4v-4.8"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function AutomationIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 3.5v2.3M12 18.2v2.3M20.5 12h-2.3M5.8 12H3.5M17.6 6.4l-1.6 1.6M8 16l-1.6 1.6M17.6 17.6 16 16M8 8 6.4 6.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AIIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="7" y="7" width="10" height="10" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.2 5.2l1.5 1.5M17.3 17.3l1.5 1.5M18.8 5.2l-1.5 1.5M6.7 17.3l-1.5 1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export type CapabilityIconKey = "map" | "brand" | "interface" | "systems" | "automation" | "ai";

export const CAPABILITY_ICONS: Record<CapabilityIconKey, (props: IconProps) => React.JSX.Element> = {
  map: MapIcon,
  brand: BrandIcon,
  interface: InterfaceIcon,
  systems: SystemsIcon,
  automation: AutomationIcon,
  ai: AIIcon,
};
