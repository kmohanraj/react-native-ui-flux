import {
  createContext,
  type ComponentRef,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  Keyboard,
  Platform,
  ScrollView,
  TextInput,
  type ScrollViewProps,
} from "react-native";

export const RevealField = createContext<(() => void) | undefined>(undefined);

export function keyboardAdjustment(
  bottom: number,
  keyboardTop: number,
  fieldBottom: number,
) {
  return {
    overlap: Math.max(0, bottom - keyboardTop),
    scroll: Math.max(0, fieldBottom + 24 - Math.min(bottom, keyboardTop)),
  };
}

export function KeyboardScrollView({ children, ...props }: ScrollViewProps) {
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const offset = useRef(0);
  const frame = useRef<number | undefined>(undefined);
  const [overlap, setOverlap] = useState(0);
  const reveal = useCallback(() => {
    if (frame.current !== undefined) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const field = TextInput.State.currentlyFocusedInput();
      const keyboard = Keyboard.metrics();
      if (!field || !keyboard) return;
      scroll.current?.measureInWindow((_x, top, _width, height) => {
        field.measureInWindow((_left, y, _w, h) => {
          if (
            !h ||
            !height ||
            !Keyboard.isVisible() ||
            field !== TextInput.State.currentlyFocusedInput()
          )
            return;
          const adjustment = keyboardAdjustment(
            top + height,
            keyboard.screenY,
            y + h,
          );
          // Android may have resized the window already. Only pad the covered portion.
          if (Platform.OS === "android") setOverlap(adjustment.overlap);
          if (adjustment.scroll)
            scroll.current?.scrollTo({
              y: offset.current + adjustment.scroll,
              animated: true,
            });
        });
      });
    });
  }, []);
  useEffect(() => {
    const show = Keyboard.addListener("keyboardDidShow", reveal);
    const change = Keyboard.addListener("keyboardDidChangeFrame", reveal);
    const hide = Keyboard.addListener("keyboardDidHide", () => setOverlap(0));
    return () => {
      show.remove();
      hide.remove();
      change.remove();
      if (frame.current !== undefined) cancelAnimationFrame(frame.current);
    };
  }, [reveal]);
  return (
    <RevealField.Provider value={reveal}>
      <ScrollView
        {...props}
        ref={scroll}
        automaticallyAdjustKeyboardInsets
        keyboardDismissMode={props.keyboardDismissMode ?? "on-drag"}
        scrollEventThrottle={16}
        onScroll={(event) => {
          props.onScroll?.(event);
          offset.current = event.nativeEvent.contentOffset.y;
        }}
        onLayout={(event) => {
          props.onLayout?.(event);
          reveal();
        }}
        onContentSizeChange={(w, h) => {
          props.onContentSizeChange?.(w, h);
          reveal();
        }}
        contentContainerStyle={[
          props.contentContainerStyle,
          overlap > 0 && { paddingBottom: overlap + 24 },
        ]}
      >
        {children}
      </ScrollView>
    </RevealField.Provider>
  );
}
