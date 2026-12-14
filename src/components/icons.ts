import { Award, BadgeCheck, CalendarDays, Clock, Flag, KeyRound, Layers, Moon, Rocket, Settings, Sun, Target, Zap, type LucideIcon } from 'lucide-react'
import type { IconName } from '../data/courses'

export const courseIcons: Record<IconName, LucideIcon> = {
  zap: Zap, cog: Settings, sun: Sun, moon: Moon, calendar: CalendarDays, layers: Layers, rocket: Rocket, flag: Flag, key: KeyRound, award: Award,
}
export const trustIcons: Record<string, LucideIcon> = { badge: BadgeCheck, target: Target, clock: Clock, flag: Flag }
