import * as React from 'react';

// ১. প্রতিটি আইকনের জন্য আলাদা আলাদা ফিক্সড কম্পোনেন্ট
export function ArrowLeftIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

export function ArrowRightIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M15 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M9 18l6-6 6 6" />
    </svg>
  );
}

export function ArrowDownIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M15 6l-6 6 6-6" />
    </svg>
  );
}

export function ChevronUpIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M4 16l4-4 4 4" />
    </svg>
  );
}

export function ChevronDownIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M4 10l4 4 4-4" />
    </svg>
  );
}

export function ChevronLeftIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M15 3l-4-4 4-4" />
    </svg>
  );
}

export function ChevronRightIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M9 3l4 4-4 4" />
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

export function EyeIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 12z" />
    </svg>
  );
}

export function ToggleIndicatorIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M5 12l5 5L20 6" />
    </svg>
  );
}

export function BackArrowIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

export function SpinnerIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M4 12a8 8 0 018 8L4 12a8 8 0 01-8-8z" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-700"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M3 12l2-5h14l2 5M12 3v12M3 12h18M12 3l9 9M3 12l9 9" />
    </svg>
  );
}

export function StarIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L12.1 16.38l-5.18-3.23L12 21l8.23-6.59L22 14.13l-5.08-4.86L12 2z" />
    </svg>
  );
}

export function UserIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M5 12a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
    </svg>
  );
}

export function SettingIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M12 19c-2 0-4-1.25-4-3s2-3 4-3 4 1.25 4 3-2 3-4 3z" />
    </svg>
  );
}

export function BellIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M8 16c.5 0 1 .2 1.5.5s1 1 1 1-.5 1-1 1-.5-1-1-1C7 13 6 14.5 6 16s1 1 1.5.5M12 12c.5 0 1 .2 1.5.5s1 1 1 1-.5 1-1 1-.5-1-1-1M16 16c.5 0 1 .2 1.5.5s1 1 1 1-.5 1-1 1-.5-1-1-1M8 8c0-1.5.5-1.5 1.5-1.5S11 6.5 11 8s-.5 1.5-1.5 1.5M12 8c0-1.5.5-1.5 1.5-1.5S13.5 6.5 12 8s-.5 1.5-1.5 1.5" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.02 19.79 19.79 0 01-6.07-.57M2 21v-2a4 4 0 014-4h12a4 4 0 014 4v2m-.48-5A32.53 32.53 0 015.5 20a32.53 32.53 0 01.48-5.94M7.54 5.09a5 5 0 00-.54 1.04c.03.15.06.3.09.45a9 9 0 01-.23 2.17M21 12a1 1 0 01-.27.17.9.9 0 01-.45-.15A14.37 14.37 0 0118 12.07a14.37 14.37 0 01-.53-.02M7 21a4 4 0 01-4-4V7a4 4 0 014-4h4a4 4 0 014 4v14z" />
    </svg>
  );
}

// ৪. অ্যুথার হেডার আইকন
export function AuthHeaderIcon() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h12v4"></path>
      <path d="M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"></path>
      <circle cx="16.5" cy="14.5" r="1.2" fill="#fff"></circle>
    </svg>
  );
}

// ২. নাম দিয়ে ম্যাপিং করার ডিকশনারি
const iconComponents: Record<string, React.ComponentType> = {
  'arrow-left': ArrowLeftIcon,
  'arrow-right': ArrowRightIcon,
  'arrow-up': ArrowUpIcon,
  'arrow-down': ArrowDownIcon,
  'chevron-up': ChevronUpIcon,
  'chevron-down': ChevronDownIcon,
  'chevron-left': ChevronLeftIcon,
  'chevron-right': ChevronRightIcon,
  'calendar': CalendarIcon,
  'eye': EyeIcon,
  'toggle-indicator': ToggleIndicatorIcon,
  'back-arrow': BackArrowIcon,
  'spinner': SpinnerIcon,
  'close': CloseIcon,
  'menu': MenuIcon,
  'star': StarIcon,
  'user': UserIcon,
  'setting': SettingIcon,
  'bell': BellIcon,
  'phone': PhoneIcon,
  'auth-header-icon': AuthHeaderIcon,
};

type IconName = keyof typeof iconComponents | string;

interface IconProps {
  name: IconName;
}

// ৩. মেইন কম্পোনেন্ট যা শুধু নাম দিয়ে কল করলে ফিক্সড আইকন রেন্ডার করবে
export function Icon({ name }: IconProps) {
  const SelectedIcon = iconComponents[name];

  if (SelectedIcon) {
    return <SelectedIcon />;
  }

  return (
    <svg
      className="h-5 w-5 text-slate-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M12 2v20M2 12h20" />
    </svg>
  );
}

export default Icon;
