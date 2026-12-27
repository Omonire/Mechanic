import {
  BatteryCharging,
  CircleDot,
  Cog,
  Compass,
  Disc,
  Droplet,
  FlaskConical,
  Gauge,
  ShieldCheck,
  Wind,
  Zap,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

const map: Record<string, LucideIcon> = {
  droplet: Droplet,
  disc: Disc,
  gauge: Gauge,
  circle: CircleDot,
  battery: BatteryCharging,
  wind: Wind,
  shield: ShieldCheck,
  compass: Compass,
  zap: Zap,
  flask: FlaskConical,
  cog: Cog,
  spring: Wrench,
};

export default function Icon({ name, size = 24, strokeWidth = 1.7 }: { name: string; size?: number; strokeWidth?: number }) {
  const Cmp = map[name] ?? Wrench;
  return <Cmp size={size} strokeWidth={strokeWidth} />;
}
