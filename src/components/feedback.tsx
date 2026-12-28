import { KeyboardScrollView } from "./KeyboardScrollView";
import { themedStyles, usePalette, useLabels } from "../theme";
import { CheckCircle2, CircleAlert, X } from "lucide-react-native";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Field, Select } from "./kit";

export type Confirmation = {
  title: string;
  details?: string;
  customOption?: string;
  message: string;
  action: string;
  cancel: string;
  reasonOptions?: readonly string[];
  destructive?: boolean;
  requireReason?: boolean;
  onConfirm: (reason: string) => void;
};
const ConfirmationContext = createContext<(request: Confirmation) => void>(
  () => undefined,
);
export const useConfirm = () => useContext(ConfirmationContext);

export type Toast = { message: string; kind: "success" | "error" };
const ToastContext = createContext<
  (message: string, kind?: Toast["kind"]) => void
>(() => undefined);

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({
  children,
  duration = 4200,
  style,
}: {
  children: ReactNode;
  duration?: number;
  style?: import("react-native").StyleProp<import("react-native").ViewStyle>;
}) {
  const color = usePalette();
  const styles = useStyles();

  const [request, setRequest] = useState<Confirmation>();
  const [toast, setToast] = useState<Toast>();
  const { top } = useSafeAreaInsets();
  const labels = useLabels();
  const show = useCallback(
    (message: string, kind: Toast["kind"] = "success") =>
      setToast({ message, kind }),
    [],
  );
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(undefined), duration);
    return () => clearTimeout(timer);
  }, [toast, duration]);

  const Icon = toast?.kind === "error" ? CircleAlert : CheckCircle2;
  const tint = toast?.kind === "error" ? color.error : color.green;
  return (
    <ToastContext.Provider value={show}>
      <ConfirmationContext.Provider value={setRequest}>
        {children}
        {request && (
          <ConfirmationDialog
            request={request}
            close={() => setRequest(undefined)}
          />
        )}
      </ConfirmationContext.Provider>
      {toast && (
        <View
          pointerEvents="box-none"
          style={[styles.container, { top: top + 8 }]}
        >
          <View
            accessibilityLiveRegion="polite"
            style={[styles.toast, { borderLeftColor: tint }, style]}
          >
            <View style={[styles.toastIcon, { backgroundColor: color.tint }]}>
              <Icon size={19} color={tint} />
            </View>
            <Text accessibilityRole="alert" style={styles.text}>
              {toast.message}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={labels.dismiss}
              style={styles.dismiss}
              onPress={() => setToast(undefined)}
            >
              <X size={17} color={color.muted} />
            </Pressable>
          </View>
        </View>
      )}
    </ToastContext.Provider>
  );
}

export function ConfirmationDialog({
  request,
  close,
  style,
}: {
  style?: import("react-native").StyleProp<import("react-native").ViewStyle>;
  request: Confirmation;
  close: () => void;
}) {
  const color = usePalette();
  const styles = useStyles();

  const { title, details, message, action, cancel, destructive, onConfirm } =
    request;
  const tint = destructive
    ? color.dark
      ? "#b53732"
      : color.error
    : color.primaryFill;
  const Icon = destructive ? CircleAlert : CheckCircle2;
  const labels = useLabels();
  const [reason, setReason] = useState("");
  const [choice, setChoice] = useState("");
  const custom =
    !request.reasonOptions ||
    (!!request.customOption && choice === request.customOption);
  const selectedReason = custom ? reason.trim() : choice;
  const [invalid, setInvalid] = useState(false);
  const resolved = useRef(false);
  const finish = (confirmed: boolean) => {
    if (resolved.current) return;
    if (confirmed && request.requireReason && !selectedReason) {
      setInvalid(true);
      return;
    }
    resolved.current = true;
    close();
    if (confirmed) onConfirm(selectedReason);
  };
  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={() => finish(false)}
    >
      <View style={styles.overlay}>
        <Pressable
          accessible={false}
          style={StyleSheet.absoluteFill}
          onPress={() => finish(false)}
        />
        <View style={[styles.dialog, style]} accessibilityViewIsModal>
          <KeyboardScrollView
            contentContainerStyle={styles.body}
            keyboardShouldPersistTaps="handled"
          >
            <View style={[styles.symbol, { backgroundColor: color.tint }]}>
              <Icon size={28} color={tint} />
            </View>
            <Text accessibilityRole="header" style={styles.title}>
              {title}
            </Text>
            {!!details && <Text style={styles.details}>{details}</Text>}
            <Text style={styles.message}>{message}</Text>
            {request.requireReason && (
              <View style={{ width: "100%" }}>
                {request.reasonOptions && (
                  <Select
                    autoSelectSingle={false}
                    required
                    label={labels.reason}
                    value={choice}
                    options={request.reasonOptions.map((value) => ({
                      value,
                      label: value,
                    }))}
                    onChange={(value) => {
                      setChoice(value);
                      setInvalid(false);
                    }}
                  />
                )}
                {invalid && !custom && (
                  <Text style={{ color: color.error }}>{labels.required}</Text>
                )}
                {custom && (
                  <Field
                    required
                    label={
                      request.reasonOptions
                        ? labels.customReason
                        : labels.reason
                    }
                    multiline
                    maxLength={500}
                    value={reason}
                    onChangeText={(value) => {
                      setInvalid(false);
                      setReason(value);
                    }}
                    error={invalid ? labels.required : undefined}
                  />
                )}
              </View>
            )}
            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => finish(false)}
                style={({ pressed }) => [
                  styles.button,
                  styles.cancel,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.buttonText}>{cancel}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => finish(true)}
                style={({ pressed }) => [
                  styles.button,
                  { backgroundColor: tint },
                  pressed && styles.pressed,
                ]}
              >
                <Text style={[styles.buttonText, { color: color.white }]}>
                  {action}
                </Text>
              </Pressable>
            </View>
          </KeyboardScrollView>
        </View>
      </View>
    </Modal>
  );
}

const useStyles = themedStyles((color, theme) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
      backgroundColor: "#09282099",
    },
    dialog: {
      width: "100%",
      maxWidth: 400,
      maxHeight: "88%",
      backgroundColor: color.surface,
      borderRadius: 26,
      overflow: "hidden",
    },
    body: { alignItems: "center", padding: 22, gap: 14 },
    symbol: {
      width: 56,
      height: 56,
      borderRadius: 28,
      justifyContent: "center",
      alignItems: "center",
    },
    title: {
      ...theme.typography.heavy,
      fontSize: 21,
      color: color.ink,
      textAlign: "center",
    },
    details: {
      color: color.navy,
      ...theme.typography.bold,
      fontSize: 15,
      lineHeight: 23,
      textAlign: "center",
      backgroundColor: color.background,
      borderRadius: 14,
      overflow: "hidden",
      padding: 12,
      width: "100%",
    },
    message: {
      color: color.muted,
      fontSize: 15,
      lineHeight: 22,
      textAlign: "center",
    },
    actions: {
      flexDirection: "row",
      flexWrap: "wrap",
      width: "100%",
      gap: 10,
      marginTop: 6,
    },
    button: {
      flexGrow: 1,
      flexBasis: 108,
      minHeight: 48,
      padding: 10,
      borderRadius: 14,
      justifyContent: "center",
    },
    cancel: { borderWidth: 1, borderColor: color.border },
    pressed: { opacity: 0.7 },
    buttonText: {
      color: color.navy,
      textAlign: "center",
      ...theme.typography.bold,
      fontSize: 15,
    },
    container: {
      position: "absolute",
      left: 12,
      right: 12,
      alignItems: "center",
      zIndex: 1000,
    },
    toastIcon: {
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: "center",
      justifyContent: "center",
    },
    toast: {
      width: "100%",
      maxWidth: 420,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      paddingLeft: 12,
      minHeight: 60,
      backgroundColor: color.surface,
      borderWidth: 1,
      borderColor: color.border,
      borderLeftWidth: 3,
      borderRadius: 14,
      elevation: 6,
      boxShadow: theme.shadows.toast,
    },
    text: {
      flex: 1,
      paddingVertical: 12,
      color: color.ink,
      ...theme.typography.semibold,
      fontSize: 14,
      lineHeight: 20,
    },
    dismiss: {
      width: 44,
      minHeight: 44,
      alignItems: "center",
      justifyContent: "center",
    },
  }),
);
