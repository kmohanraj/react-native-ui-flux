import type { ComponentProps } from "react";
export type KeyboardScrollViewProps = ComponentProps<
  typeof import("../components/KeyboardScrollView").KeyboardScrollView
>;
export type BottomSheetProps = ComponentProps<
  typeof import("../components/layout").BottomSheet
>;
export type LoaderProps = ComponentProps<
  typeof import("../components/layout").Loader
>;
export type CheckboxProps = ComponentProps<
  typeof import("../components/layout").Checkbox
>;
export type ToastProviderProps = ComponentProps<
  typeof import("../components/feedback").ToastProvider
>;
export type ConfirmationDialogProps = ComponentProps<
  typeof import("../components/feedback").ConfirmationDialog
>;
export type SkeletonProps = ComponentProps<
  typeof import("../components/Skeleton").Skeleton
>;
export type DateFieldProps = ComponentProps<
  typeof import("../components/DateField").DateField
>;
export type ScreenProps = ComponentProps<
  typeof import("../components/kit").Screen
>;
export type HeaderProps = ComponentProps<
  typeof import("../components/kit").Header
>;
export type CardProps = ComponentProps<typeof import("../components/kit").Card>;
export type SectionTitleProps = ComponentProps<
  typeof import("../components/kit").SectionTitle
>;
export type BodyProps = ComponentProps<typeof import("../components/kit").Body>;
export type MutedProps = ComponentProps<
  typeof import("../components/kit").Muted
>;
export type ErrorTextProps = ComponentProps<
  typeof import("../components/kit").ErrorText
>;
export type StatusBadgeProps = ComponentProps<
  typeof import("../components/kit").StatusBadge
>;
export type RecordCardSummaryProps = ComponentProps<
  typeof import("../components/kit").RecordCardSummary
>;
export type FilterButtonProps = ComponentProps<
  typeof import("../components/kit").FilterButton
>;
export type FieldProps = ComponentProps<
  typeof import("../components/kit").Field
>;
export type AmountFieldProps = ComponentProps<
  typeof import("../components/kit").AmountField
>;
export type SelectProps = ComponentProps<
  typeof import("../components/kit").Select
>;
export type ClearButtonProps = ComponentProps<
  typeof import("../components/kit").ClearButton
>;
export type ActionProps = ComponentProps<
  typeof import("../components/kit").Action
>;
export type RadioButtonProps = ComponentProps<
  typeof import("../components/kit").RadioButton
>;
export type ButtonProps = ActionProps;
export type InputProps = FieldProps;
export type BadgeProps = StatusBadgeProps;
