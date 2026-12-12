// TypeScript declarations for window.Luminescence (React 18 UMD bundle)
import type * as React from "react";

export type TipPos = "t" | "b" | "l" | "r" | "tl" | "bl" | "br";
export type Tone =
  | "accent"
  | "success"
  | "info"
  | "wait"
  | "folder"
  | "pdf"
  | "doc"
  | "xls"
  | "danger"
  | "amber"
  | "teal"
  | "rose"
  | "tag"
  | "slate"
  | "cite"
  | "csv"
  | "rail"
  | "neutral";

export interface CommonProps {
  className?: string;
  style?: React.CSSProperties;
  tip?: string;
  tipPos?: TipPos;
  ariaLabel?: string;
  children?: React.ReactNode;
}

export interface IconProps extends CommonProps {
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | 10 | 12 | 16 | 18 | 20 | 24;
  wrapped?: boolean;
  strokeWidth?: string;
  ariaHidden?: boolean | "true" | "false";
}

export interface TileProps extends CommonProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  tone?: Tone | string;
  ext?: boolean;
  emoji?: string;
  icon?: string;
  src?: string;
  alt?: string;
  unread?: boolean;
  as?: "span" | "button";
  onClick?: React.MouseEventHandler<HTMLElement>;
}

export interface ChipProps extends CommonProps {
  variant?: "scope" | "mention" | "tag" | "plan";
  paid?: boolean;
  tone?: string;
  leading?: React.ReactNode;
  onClose?: React.MouseEventHandler<HTMLButtonElement>;
  closeLabel?: string;
  closeTip?: string;
  closeTipPos?: TipPos;
}

export interface KbdProps extends CommonProps {}

export interface StatusIndicatorProps extends CommonProps {
  status:
    | "new"
    | "waiting"
    | "working"
    | "done"
    | "error"
    | "paused"
    | "time"
    | "dot-wait"
    | "dot-unread"
    | "dot-accent"
    | "dot-wait-ring";
  label?: string;
  time?: string;
  wrapped?: boolean;
  decorative?: boolean;
}

export interface ToastProps extends CommonProps {
  tone?: "ok" | "no" | "none";
  actionLabel?: string;
  onAction?: React.MouseEventHandler<HTMLButtonElement>;
}

export interface TooltipProps extends CommonProps {
  text?: string;
  shortcut?: string;
}

export interface ButtonProps extends CommonProps {
  variant?: "fill" | "line" | "quiet" | "danger" | "danger-fill";
  size?: "md" | "sm";
  pill?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  icon?: string | React.ReactNode;
  hover?: boolean;
  pressed?: boolean;
  focus?: boolean;
  active?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export interface IconButtonProps extends CommonProps {
  size?: "sm" | "md" | "toolbar";
  active?: boolean;
  hover?: boolean;
  pressed?: boolean;
  focus?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  label?: string;
  icon?: string | React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export interface TextInputProps extends CommonProps {
  inline?: boolean;
  hover?: boolean;
  focus?: boolean;
  error?: boolean;
  disabled?: boolean;
  type?: string;
  value?: string | number;
  defaultValue?: string | number;
  placeholder?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
}

export interface TextareaProps extends CommonProps {
  tall?: boolean;
  hover?: boolean;
  focus?: boolean;
  error?: boolean;
  disabled?: boolean;
  rows?: number;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLTextAreaElement>;
  onBlur?: React.FocusEventHandler<HTMLTextAreaElement>;
}

export interface CheckboxProps extends CommonProps {
  checked?: boolean;
  mixed?: boolean;
  disabled?: boolean;
  decorative?: boolean;
  as?: "label" | "span";
  label?: React.ReactNode;
  hover?: boolean;
  pressed?: boolean;
  focus?: boolean;
  onChange?: (checked: boolean, e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface RadioProps extends CommonProps {
  checked?: boolean;
  disabled?: boolean;
  name?: string;
  value?: string;
  label?: React.ReactNode;
  hover?: boolean;
  pressed?: boolean;
  focus?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
}

export interface SwitchProps extends CommonProps {
  checked?: boolean;
  disabled?: boolean;
  label?: React.ReactNode;
  hover?: boolean;
  pressed?: boolean;
  focus?: boolean;
  onChange?: (checked: boolean, e: React.SyntheticEvent) => void;
}

export interface FieldProps extends CommonProps {
  as?: "div" | "label";
  label?: React.ReactNode;
  htmlFor?: string;
  hint?: React.ReactNode;
  error?: boolean | string;
  control?: "input" | "textarea" | "select";
  numeric?: boolean;
  disabled?: boolean;
  options?: Array<string | { value: string; label: string }>;
}

export interface SegmentedControlProps extends CommonProps {
  options: Array<{
    value: string;
    label?: React.ReactNode;
    icon?: string | React.ReactNode;
    count?: React.ReactNode;
    disabled?: boolean;
    active?: boolean;
    ariaLabel?: string;
    tip?: string;
    tipPos?: TipPos;
    title?: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
  }>;
  value?: string;
  onChange?: (value: string, option: unknown) => void;
  variant?: "default" | "text" | "icons";
  autoWidth?: boolean;
  role?: "tablist" | "radiogroup" | "group";
}

export interface TabsProps extends CommonProps {
  items: Array<{
    id: string;
    label: React.ReactNode;
    disabled?: boolean;
    active?: boolean;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
  }>;
  value?: string;
  onChange?: (id: string, item: unknown) => void;
}

export interface ListRowProps extends CommonProps {
  as?: "button" | "div" | "a";
  active?: boolean;
  hover?: boolean;
  danger?: boolean;
  locked?: boolean;
  more?: boolean;
  disabled?: boolean;
  leading?: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  titleClass?: string;
  meta?: React.ReactNode;
  trailing?: React.ReactNode;
  actions?: React.ReactNode;
  role?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
}

export const Activity: React.FC<any>;
export const AgentCard: React.FC<any>;
export const AgentPicker: React.FC<any>;
export const Ask: React.FC<any>;
export const Button: React.FC<ButtonProps>;
export const Chart: React.FC<any> & {
  Card: React.FC<any>;
  Kpi: React.FC<any>;
  Bars: React.FC<any>;
  Split: React.FC<any>;
};
export const Checkbox: React.FC<CheckboxProps>;
export const Chip: React.FC<ChipProps>;
export const Citation: React.FC<any>;
export const CommandPalette: React.FC<any>;
export const Comment: React.FC<any>;
export const Composer: React.FC<any>;
export const Dialog: React.FC<any>;
export const Document: React.FC<any> & { Heading: React.FC<any>; Paragraph: React.FC<any> };
export const EditingIsland: React.FC<any> & { Button: React.FC<any> };
export const Field: React.FC<FieldProps>;
export const FileEdits: React.FC<any>;
export const FolderPicker: React.FC<any>;
export const Icon: React.FC<IconProps>;
export const IconButton: React.FC<IconButtonProps>;
export const IconPicker: React.FC<any>;
export const Island: React.FC<any> & {
  Chip: React.FC<any>;
  Divider: React.FC<any>;
  Scope: React.FC<any>;
  Tag: React.FC<any>;
};
export const Kbd: React.FC<KbdProps>;
export const ListRow: React.FC<ListRowProps>;
export const Menu: React.FC<any>;
export const Message: React.FC<any>;
export const ModelConfig: React.FC<any>;
export const ModelPicker: React.FC<any>;
export const Panel: React.FC<any> & {
  Head: React.FC<any>;
  Body: React.FC<any>;
  Messages: React.FC<any>;
  ChatSwitch: React.FC<any>;
  Orchestrator: React.FC<any>;
  Knowledge: React.FC<any>;
};
export const Participants: React.FC<any>;
export const Permission: React.FC<any>;
export const Radio: React.FC<RadioProps>;
export const Rail: React.FC<any> & { Item: React.FC<any> };
export const ReviewIsland: React.FC<any>;
export const SegmentedControl: React.FC<SegmentedControlProps>;
export const Sidebar: React.FC<any> & {
  Head: React.FC<any>;
  FolderButton: React.FC<any>;
  Banner: React.FC<any>;
  Zones: React.FC<any>;
  PaneHead: React.FC<any>;
  Group: React.FC<any>;
  Empty: React.FC<any>;
  More: React.FC<any>;
};
export const SourcePicker: React.FC<any>;
export const StatusIndicator: React.FC<StatusIndicatorProps>;
export const Switch: React.FC<SwitchProps>;
export const Tabs: React.FC<TabsProps>;
export const Textarea: React.FC<TextareaProps>;
export const TextInput: React.FC<TextInputProps>;
export const Tile: React.FC<TileProps>;
export const Toast: React.FC<ToastProps>;
export const Tooltip: React.FC<TooltipProps>;
export const WorkspaceHeader: React.FC<any>;
export function cx(...args: any[]): string;
export function tipProps(
  tip?: string,
  tipPos?: TipPos,
  baseClass?: string,
): { className?: string; "data-tip"?: string };
