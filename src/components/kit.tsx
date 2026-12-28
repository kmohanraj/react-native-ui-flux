import { themedStyles, usePalette, useTheme, useLabels } from "../theme";
import { KeyboardScrollView, RevealField } from "./KeyboardScrollView";
import { formatAmountInput, normalizeAmountInput } from "../utils/decimal";
import {
  Search,
  Funnel,
  ChevronDown,
  ChevronUp,
  Check,
  Eye,
  EyeOff,
  X,
} from "lucide-react-native";
import { useContext, useEffect, useRef, useState } from "react";

import {
  ActivityIndicator,
  AppState,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextStyle,
  type TextInputProps,
  type ViewStyle,
} from "react-native";
import type { ReactNode } from "react";

export function Screen({
  title,
  subtitle,
  action,
  children,
  style,
  contentStyle,
  keyboardAware = true,
}: {
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  keyboardAware?: boolean;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  const styles = useStyles();

  const Container = keyboardAware ? KeyboardScrollView : ScrollView;
  return (
    <Container
      style={[styles.screen, style]}
      contentContainerStyle={[styles.content, contentStyle]}
      keyboardShouldPersistTaps="handled"
    >
      <Header title={title} subtitle={subtitle} action={action} />
      {children}
    </Container>
  );
}

export function Header({
  title,
  subtitle,
  action,
  style,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const styles = useStyles();
  return (
    <View style={[styles.headingRow, style]}>
      <View style={styles.heading}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        {!!subtitle && <Muted>{subtitle}</Muted>}
      </View>
      {action}
    </View>
  );
}
export function Card({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const styles = useStyles();
  return (
    <View style={[styles.card, useTheme().variants.card, style]}>
      {children}
    </View>
  );
}
export function SectionTitle({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  const styles = useStyles();
  return (
    <Text accessibilityRole="header" style={[styles.sectionTitle, style]}>
      {children}
    </Text>
  );
}
export function Body({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  const styles = useStyles();
  return <Text style={[styles.body, style]}>{children}</Text>;
}
export function Muted({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  const styles = useStyles();
  return <Text style={[styles.muted, style]}>{children}</Text>;
}
export function ErrorText({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  const styles = useStyles();
  return (
    <Text accessibilityRole="alert" style={[styles.error, style]}>
      {children}
    </Text>
  );
}
export type BadgeTone = "success" | "warning" | "danger";
export function StatusBadge({
  value,
  tone = "success",
  style,
}: {
  value: string;
  tone?: BadgeTone;
  style?: StyleProp<TextStyle>;
}) {
  const styles = useStyles();
  return value ? (
    <Text
      style={[
        styles.badge,
        tone === "danger"
          ? styles.dangerBadge
          : tone === "warning"
            ? styles.warningBadge
            : styles.goodBadge,
        style,
      ]}
    >
      {value}
    </Text>
  ) : null;
}

export function RecordCardSummary({
  title,
  subtitle,
  status,
  tone,
  style,
  expanded,
  onPress,
  children,
}: {
  title: string;
  subtitle?: ReactNode;
  status?: string;
  tone?: BadgeTone;
  style?: StyleProp<ViewStyle>;
  expanded: boolean;
  onPress: () => void;
  children: ReactNode;
}) {
  const color = usePalette();
  const styles = useStyles();

  const initials = title
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded }}
      onPress={onPress}
      style={[styles.recordSummary, style]}
    >
      <View style={styles.recordHeader}>
        <View style={styles.recordAvatar}>
          <Text style={styles.recordInitials}>{initials}</Text>
        </View>
        <View style={styles.recordIdentity}>
          <SectionTitle>{title}</SectionTitle>
          {!!subtitle && <Muted>{subtitle}</Muted>}
        </View>
        {status && <StatusBadge tone={tone} value={status} />}
        {expanded ? (
          <ChevronUp size={15} color={color.muted} />
        ) : (
          <ChevronDown size={15} color={color.muted} />
        )}
      </View>
      {children}
    </Pressable>
  );
}

export function FilterButton({
  style,
  expanded,
  active,
  onPress,
}: {
  style?: StyleProp<ViewStyle>;
  expanded: boolean;
  active: boolean;
  onPress: () => void;
}) {
  const color = usePalette();
  const styles = useStyles();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={useLabels().filters}
      accessibilityState={{ expanded }}
      onPress={onPress}
      style={[
        styles.filter,
        (expanded || active) && styles.filterActive,
        style,
      ]}
    >
      <Funnel size={19} color={color.navy} />
    </Pressable>
  );
}

export const fieldHeights = { inside: 60, standard: 56, compact: 48 } as const;

export function Field({
  label,
  required,
  style,
  hideLabel,
  searchIcon,
  size = searchIcon ? "compact" : "standard",
  clearable = searchIcon,
  onClear,
  error,
  message,
  ...props
}: TextInputProps & {
  size?: keyof typeof fieldHeights;
  label: string;
  required?: boolean;
  hideLabel?: boolean;
  searchIcon?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  error?: string;
  message?: string;
}) {
  const color = usePalette();
  const styles = useStyles();

  const theme = useTheme();
  const labels = useLabels();
  const reveal = useContext(RevealField);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const password = props.secureTextEntry === true;
  useEffect(() => {
    if (!visible) return;
    const listener = AppState.addEventListener("change", (state) => {
      if (state !== "active") setVisible(false);
    });
    return () => listener.remove();
  }, [visible]);
  const VisibilityIcon = visible ? EyeOff : Eye;
  const floating = searchIcon && (focused || Boolean(props.value));
  const showClear = Boolean(
    (clearable || onClear) &&
    props.value &&
    props.onChangeText &&
    props.editable !== false,
  );
  return (
    <View style={styles.field}>
      {!hideLabel && !searchIcon && (
        <Text style={styles.label}>
          {label}
          {required ? " *" : ""}
        </Text>
      )}
      <View>
        {searchIcon && !showClear && (
          <View pointerEvents="none" style={styles.searchIcon}>
            <Search size={17} color={color.muted} />
          </View>
        )}
        <TextInput
          {...props}
          secureTextEntry={password ? !visible : props.secureTextEntry}
          autoCapitalize={password ? "none" : props.autoCapitalize}
          autoCorrect={password ? false : props.autoCorrect}
          placeholder={
            searchIcon
              ? floating
                ? undefined
                : props.placeholder || label
              : props.placeholder
          }
          onContentSizeChange={(event) => {
            props.onContentSizeChange?.(event);
            if (props.multiline) reveal?.();
          }}
          onFocus={(event) => {
            if (searchIcon || color.modern || color.signature) setFocused(true);
            props.onFocus?.(event);
            reveal?.();
          }}
          onBlur={(event) => {
            if (searchIcon || color.modern || color.signature)
              setFocused(false);
            props.onBlur?.(event);
          }}
          accessibilityHint={props.accessibilityHint ?? message}
          accessibilityLabel={props.accessibilityLabel ?? label}
          placeholderTextColor={color.muted}
          style={[
            styles.input,
            { minHeight: theme.sizes[size] },
            searchIcon && styles.searchInput,
            floating && styles.searchWithLabel,
            style,
            (color.modern || color.signature) &&
              focused && { borderColor: color.accent },
            showClear && styles.clearInput,
            password && { paddingRight: showClear ? 96 : 54 },
            error && styles.invalid,
          ]}
        />
        {password && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              visible ? labels.hidePassword : labels.showPassword
            }
            accessibilityHint={label}
            onPress={() => setVisible((current) => !current)}
            style={[
              styles.clearButton,
              { width: 48 },
              showClear && { right: 43 },
            ]}
          >
            <VisibilityIcon
              size={20}
              color={visible ? color.green : color.muted}
            />
          </Pressable>
        )}
        {floating && (
          <Text
            pointerEvents="none"
            accessible={false}
            numberOfLines={1}
            style={styles.searchLabel}
          >
            {label}
            {required ? " *" : ""}
          </Text>
        )}
        {showClear && (
          <ClearButton
            label={labels.clear(label)}
            onPress={onClear ?? (() => props.onChangeText?.(""))}
          />
        )}
      </View>
      {!!message && <Muted>{message}</Muted>}
      {!!error && <ErrorText>{error}</ErrorText>}
    </View>
  );
}

export function AmountField({
  grouping,
  value,
  onChangeText,
  ...props
}: {
  grouping?: "western" | "indian";
  label: string;
  required?: boolean;
  value: string;
  style?: StyleProp<TextStyle>;
  onChangeText: (value: string) => void;
  error?: string;
}) {
  return (
    <Field
      {...props}
      value={formatAmountInput(value, grouping)}
      keyboardType="decimal-pad"
      onChangeText={(text) => {
        const amount = normalizeAmountInput(text);
        if (amount !== undefined) onChangeText(amount);
      }}
    />
  );
}

export function Select({
  style,
  label,
  required,
  value,
  options,
  onChange,
  onOpen,
  children,
  chip,
  fallbackLabel,
  disabled,
  autoSelectSingle = true,
  filter = false,
  onClear,
}: {
  label: string;
  required?: boolean;
  value: string;
  style?: StyleProp<ViewStyle>;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
  onOpen?: () => void;
  children?: ReactNode;
  chip?: "light" | "dark";
  fallbackLabel?: string;
  disabled?: boolean;
  autoSelectSingle?: boolean;
  filter?: boolean;
  onClear?: () => void;
}) {
  const color = usePalette();
  const styles = useStyles();

  const [open, setOpen] = useState(false);
  const defaulted = useRef<string | undefined>(undefined);
  const actualOptions = options.filter((option) => option.value !== "");
  const onlyChoice =
    !filter && actualOptions.length === 1 ? actualOptions[0].value : undefined;
  useEffect(() => {
    if (
      disabled ||
      !autoSelectSingle ||
      !onlyChoice ||
      value ||
      defaulted.current === onlyChoice
    )
      return;
    defaulted.current = onlyChoice;
    onChange(onlyChoice);
  }, [disabled, autoSelectSingle, onlyChoice, onChange, value]);
  const reset =
    onClear ??
    (filter && options.length && options[0].value !== value
      ? () => onChange(options[0].value)
      : undefined);
  const showClear = Boolean(value && reset && !disabled);
  const selected = options.find((option) => option.value === value);
  const labels = useLabels();
  const display =
    selected?.label ?? (value ? (fallbackLabel ?? value) : labels.select);
  return (
    <View style={styles.field}>
      {!chip && (
        <Text style={styles.label}>
          {label}
          {required ? " *" : ""}
        </Text>
      )}
      <View>
        <Pressable
          accessibilityRole="combobox"
          accessibilityLabel={label}
          accessibilityState={{ expanded: open, disabled }}
          disabled={disabled}
          accessibilityValue={{ text: display }}
          onPress={() => {
            setOpen(true);
            onOpen?.();
          }}
          style={[
            styles.input,
            styles.select,
            chip && styles.chip,
            chip === "dark" && styles.darkChip,
            showClear && styles.clearInput,
            style,
          ]}
        >
          <Text
            style={[styles.body, chip === "dark" && styles.chipText]}
            numberOfLines={1}
          >
            {display}
          </Text>
          {!chip && !showClear && <ChevronDown size={17} color={color.muted} />}
        </Pressable>
        {showClear && (
          <ClearButton
            label={labels.clear(label)}
            dark={chip === "dark"}
            onPress={() => reset?.()}
          />
        )}
      </View>
      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <View style={styles.overlay}>
          <Pressable
            style={StyleSheet.absoluteFill}
            accessibilityLabel={labels.close}
            onPress={() => setOpen(false)}
          />
          <View style={styles.menu} accessibilityViewIsModal>
            <SectionTitle>{label}</SectionTitle>
            <ScrollView keyboardShouldPersistTaps="handled">
              {children}
              {options.map((option) => (
                <Pressable
                  key={option.value}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: value === option.value }}
                  onPress={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  style={styles.option}
                >
                  <Body>{option.label}</Body>
                  {value === option.value && (
                    <Check size={18} color={color.green} />
                  )}
                </Pressable>
              ))}
            </ScrollView>
            <Action
              label={labels.close}
              secondary
              onPress={() => setOpen(false)}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

export function ClearButton({
  label,
  onPress,
  dark,
}: {
  label: string;
  onPress: () => void;
  dark?: boolean;
}) {
  const color = usePalette();
  const styles = useStyles();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.clearButton}
    >
      <X size={18} color={dark ? color.white : color.muted} />
    </Pressable>
  );
}

export function Action({
  label,
  onPress,
  disabled,
  secondary,
  busy,
  icon,
  style,
  textStyle,
  variant = secondary ? "secondary" : "primary",
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
  variant?: "primary" | "secondary" | "destructive";
  textStyle?: StyleProp<TextStyle>;
  busy?: boolean;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const color = usePalette();
  const styles = useStyles();

  const theme = useTheme();
  const alt = variant === "secondary";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || busy, busy }}
      disabled={disabled || busy}
      onPress={onPress}
      style={({ pressed }) => [
        styles.action,
        alt && styles.secondary,
        variant === "destructive" && { backgroundColor: color.danger },
        theme.variants[variant],
        style,
        (disabled || busy || pressed) && styles.dim,
      ]}
    >
      {busy ? (
        <ActivityIndicator color={alt ? color.green : color.white} />
      ) : (
        icon
      )}
      <Text style={[styles.actionText, alt && styles.secondaryText, textStyle]}>
        {label}
      </Text>
    </Pressable>
  );
}

const useStyles = themedStyles((color, theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: color.background },
    content: {
      paddingHorizontal: theme.spacing.page,
      paddingVertical: 24,
      gap: theme.spacing.gap,
      width: "100%",
      maxWidth: 740,
      alignSelf: "center",
    },
    headingRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 12,
      marginBottom: 4,
    },
    heading: { flex: 1, gap: 5 },
    badge: {
      fontSize: 10,
      ...theme.typography.heavy,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 16,
      overflow: "hidden",
      flexShrink: 1,
    },
    dangerBadge: { color: color.danger, backgroundColor: color.dangerSurface },
    warningBadge: {
      color: color.warning,
      backgroundColor: color.warningSurface,
    },
    goodBadge: { color: color.success, backgroundColor: color.successSurface },
    title: {
      color: color.ink,
      fontSize: 27,
      ...theme.typography.heavy,
      letterSpacing: -1.08,
    },
    sectionTitle: { color: color.ink, fontSize: 15, ...theme.typography.heavy },
    body: {
      flexShrink: 1,
      color: color.ink,
      ...theme.typography.regular,
      fontSize: 14,
      lineHeight: 21,
    },
    muted: {
      color: color.muted,
      ...theme.typography.medium,
      fontSize: 12,
      lineHeight: 20,
    },
    error: {
      color: color.error,
      ...theme.typography.medium,
      fontSize: 12,
      lineHeight: 20,
    },
    card: {
      backgroundColor: color.surface,
      borderColor: color.border,
      borderWidth: theme.borders.width,
      borderRadius: theme.radius.card,
      boxShadow: theme.shadows.card,
      padding: theme.spacing.card,
      gap: 9,
    },
    filter: {
      width: theme.sizes.compact,
      height: theme.sizes.compact,
      borderWidth: theme.borders.width,
      borderColor: color.border,
      borderRadius: theme.radius.field,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: color.surface,
    },
    filterActive: { backgroundColor: color.tint },
    field: { gap: theme.spacing.field },
    label: { color: color.ink, ...theme.typography.semibold, fontSize: 14 },
    recordSummary: { gap: 12 },
    recordHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
    recordAvatar: {
      width: 40,
      height: 41,
      borderRadius: 14,
      backgroundColor: color.tint,
      alignItems: "center",
      justifyContent: "center",
    },
    recordInitials: { color: color.green, ...theme.typography.heavy },
    recordIdentity: { flex: 1, gap: 3 },
    invalid: { borderColor: color.error },
    input: {
      ...theme.typography.medium,
      borderWidth: theme.borders.width,
      borderColor: color.border,
      borderRadius: theme.radius.field,
      paddingHorizontal: 12,
      minHeight: theme.sizes.compact,
      backgroundColor: color.surface,
      color: color.ink,
      fontSize: 16,
    },
    searchIcon: {
      position: "absolute",
      top: 0,
      bottom: 0,
      right: 13,
      justifyContent: "center",
      zIndex: 1,
    },
    searchInput: { fontSize: 14, paddingRight: 42, paddingVertical: 0 },
    searchWithLabel: { paddingTop: 16, paddingBottom: 1 },
    searchLabel: {
      position: "absolute",
      top: 4,
      left: 13,
      right: 42,
      color: color.muted,
      ...theme.typography.semibold,
      fontSize: 11,
      lineHeight: 15,
    },
    clearInput: { paddingRight: 42 },
    clearButton: {
      position: "absolute",
      right: 1,
      top: 0,
      bottom: 0,
      width: 42,
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1,
    },
    chip: { borderRadius: 24 },
    darkChip: { backgroundColor: color.panel, borderColor: color.navy },
    chipText: { color: color.white },
    select: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
      paddingRight: 12,
    },
    overlay: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: color.overlay,
      padding: 20,
    },
    menu: {
      width: "100%",
      maxWidth: 480,
      maxHeight: "75%",
      borderRadius: 18,
      backgroundColor: color.surface,
      padding: 16,
      gap: 10,
    },
    option: {
      minHeight: 48,
      paddingVertical: 8,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderColor: color.border,
    },
    action: {
      minHeight: theme.sizes.button,
      borderRadius: theme.radius.button,
      backgroundColor: color.primaryFill,
      paddingHorizontal: 12,
      paddingVertical: 8,
      flexDirection: "row",
      gap: 7,
      justifyContent: "center",
      alignItems: "center",
    },
    actionText: {
      color: color.white,
      fontSize: 15,
      ...theme.typography.bold,
      textAlign: "center",
    },
    secondary: { backgroundColor: color.tint },
    secondaryText: { color: color.navy },
    dim: { opacity: 0.58 },
  }),
);

export function RadioButton({
  label,
  checked,
  disabled = false,
  style,
  onSelect,
}: {
  label: string;
  checked: boolean;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  onSelect: () => void;
}) {
  const color = usePalette();

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={onSelect}
      style={[
        {
          flex: 1,
          minHeight: 44,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      <View
        style={{
          width: 18,
          height: 18,
          borderRadius: 9,
          borderWidth: 2,
          borderColor: checked ? color.green : color.muted,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {checked && (
          <View
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: color.primaryFill,
            }}
          />
        )}
      </View>
      <Text
        style={{ flexShrink: 1, color: checked ? color.green : color.navy }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
