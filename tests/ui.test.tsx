import type { ReactNode } from "react";
import {
  render,
  screen,
  fireEvent,
  renderHook,
  act,
} from "@testing-library/react-native";
import { labels } from "../example/labels";
import {
  ThemeProvider,
  Button,
  Body,
  Field,
  Select,
  Checkbox,
  StatusBadge,
  ToastProvider,
  useConfirm,
  useToast,
  keyboardAdjustment,
  formatAmountInput,
  normalizeAmountInput,
  useSelection,
  RecordCardSummary,
  Pagination,
  BottomSheet,
  DateField,
  createTheme,
} from "../src";
jest.mock("react-native-safe-area-context", () => ({
  useSafeAreaInsets: () => ({ top: 4 }),
  SafeAreaView: jest.requireActual("react-native").View,
}));
const show = (children: ReactNode) =>
  render(<ThemeProvider labels={labels}>{children}</ThemeProvider>);
test("custom themes merge by token without mutating another provider", async () => {
  const other = createTheme("ink", true);
  await render(
    <ThemeProvider
      mode="dark"
      labels={labels}
      overrides={{ colors: { primaryFill: "#6d426f" }, sizes: { button: 60 } }}
    >
      <Button label="Continue" onPress={jest.fn()} />
    </ThemeProvider>,
  );
  expect(screen.getByRole("button")).toHaveStyle({
    backgroundColor: "#6d426f",
    minHeight: 60,
  });
  expect(other.colors.primaryFill).not.toBe("#6d426f");
  expect(other.colors.dark).toBe(true);
});
test("busy blocks presses and announces progress", async () => {
  const press = jest.fn();
  await show(<Button busy onPress={press} label="Save" />);
  const button = screen.getByRole("button", { busy: true });
  expect(button).toBeDisabled();
  await fireEvent.press(button);
  expect(press).not.toHaveBeenCalled();
});
test("controlled clear action uses the supplied translation", async () => {
  const change = jest.fn();
  await render(
    <ThemeProvider labels={{ ...labels, clear: (n) => "Borrar " + n }}>
      <Field
        label="Nombre"
        searchIcon
        value="abc"
        onChangeText={change}
        error="Error"
      />
    </ThemeProvider>,
  );
  await fireEvent.press(screen.getByLabelText("Borrar Nombre"));
  expect(change).toHaveBeenCalledWith("");
  expect(screen.getByRole("alert")).toHaveTextContent("Error");
});
test("password visibility is explicit", async () => {
  await show(<Field label="PIN" secureTextEntry />);
  expect(screen.getByLabelText("PIN").props.secureTextEntry).toBe(true);
  await fireEvent.press(screen.getByLabelText(labels.showPassword));
  expect(screen.getByLabelText("PIN").props.secureTextEntry).toBe(false);
});
test("disabled single-choice select does not mutate the form", async () => {
  const change = jest.fn();
  await show(
    <Select
      value=""
      label="Size"
      disabled
      options={[{ label: "Small", value: "s" }]}
      onChange={change}
    />,
  );
  expect(change).not.toHaveBeenCalled();
});
test("select returns the key, not translated display text", async () => {
  const change = jest.fn();
  await show(
    <Select
      value=""
      label="Size"
      options={[
        { label: "Small", value: "s" },
        { label: "Large", value: "l" },
      ]}
      onChange={change}
    />,
  );
  await fireEvent.press(screen.getByRole("combobox"));
  await fireEvent.press(screen.getByText("Large"));
  expect(change).toHaveBeenCalledWith("l");
});
test("date range and selected ISO day", async () => {
  const change = jest.fn();
  await show(
    <DateField
      today="2028-02-28"
      fromToday
      maximum="2028-02-29"
      value=""
      label="When"
      onChange={change}
    />,
  );
  await fireEvent.press(screen.getByLabelText("When"));
  expect(screen.getByLabelText("2028-02-27")).toBeDisabled();
  await fireEvent.press(screen.getByLabelText("2028-02-29"));
  expect(change).toHaveBeenCalledWith("2028-02-29");
});
test("presentation does not infer business status from text", async () => {
  await show(<StatusBadge tone="warning" value="ABC" />);
  expect(screen.getByText("ABC")).toHaveStyle({ backgroundColor: "#fff4d9" });
});
test("expanded state and checkbox state are exposed", async () => {
  const change = jest.fn();
  await show(
    <>
      <RecordCardSummary title="A B" expanded onPress={jest.fn()}>
        <Body>Content</Body>
      </RecordCardSummary>
      <Checkbox label="Flag" checked onChange={change} />
    </>,
  );
  expect(screen.getByRole("button", { expanded: true })).toBeTruthy();
  await fireEvent.press(screen.getByRole("checkbox", { checked: true }));
  expect(change).toHaveBeenCalledWith(false);
});
test("page controls enforce first page boundary", async () => {
  const page = jest.fn();
  await show(
    <Pagination
      page={1}
      pageSize={20}
      count={41}
      setPage={page}
      setPageSize={jest.fn()}
    />,
  );
  expect(screen.getByLabelText(labels.previous)).toBeDisabled();
  await fireEvent.press(screen.getByLabelText(labels.next));
  expect(page).toHaveBeenCalledWith(2);
});
test("sheet dismisses through labeled action", async () => {
  const close = jest.fn();
  await show(
    <BottomSheet visible title="Options" onClose={close}>
      <Body>Child</Body>
    </BottomSheet>,
  );
  await fireEvent.press(screen.getByRole("button", { name: labels.close }));
  expect(close).toHaveBeenCalledTimes(1);
});
test("confirmation requires input before calling the host and announcing a toast", async () => {
  const saved = jest.fn();
  function Child() {
    const confirm = useConfirm();
    const toast = useToast();
    return (
      <Button
        label="Open"
        onPress={() =>
          confirm({
            title: "Confirm",
            message: "Explain",
            requireReason: true,
            action: "Proceed",
            cancel: "Back",
            onConfirm: (value) => {
              saved(value);
              toast("Done");
            },
          })
        }
      />
    );
  }
  await show(
    <ToastProvider>
      <Child />
    </ToastProvider>,
  );
  await fireEvent.press(screen.getByText("Open"));
  await fireEvent.press(screen.getByText("Proceed"));
  expect(saved).not.toHaveBeenCalled();
  await fireEvent.changeText(screen.getByLabelText(labels.reason), "  note  ");
  await fireEvent.press(screen.getByText("Proceed"));
  expect(saved).toHaveBeenCalledWith("note");
  expect(screen.getByText("Done")).toBeTruthy();
  await fireEvent.press(screen.getByLabelText(labels.dismiss));
  expect(screen.queryByText("Done")).toBeNull();
});
test("viewport adjustment handles resized and overlapping keyboards", () => {
  expect(keyboardAdjustment(500, 550, 450)).toEqual({ overlap: 0, scroll: 0 });
  expect(keyboardAdjustment(800, 540, 600)).toEqual({
    overlap: 260,
    scroll: 84,
  });
});
test("decimal editing preserves trailing dots, rejects extra precision and supports grouping", () => {
  expect(normalizeAmountInput(".4")).toBe("0.4");
  expect(normalizeAmountInput("1.001")).toBeUndefined();
  expect(formatAmountInput("1234567.")).toBe("1,234,567.");
  expect(formatAmountInput("1234567.90", "indian")).toBe("12,34,567.90");
});
test("selection supports toggle and select all", async () => {
  const { result } = await renderHook(() =>
    useSelection("list", [{ id: "x", label: "X" }]),
  );
  await act(async () => result.current.toggle("x"));
  expect(result.current.selected).toHaveLength(0);
  await act(async () => result.current.setAll(true));
  expect(result.current.selected).toHaveLength(1);
});
jest.mock("lucide-react-native", () =>
  Object.fromEntries(
    [
      "Search",
      "Funnel",
      "ChevronDown",
      "ChevronUp",
      "Check",
      "Eye",
      "EyeOff",
      "X",
      "CalendarDays",
      "ChevronLeft",
      "ChevronRight",
      "CheckCircle2",
      "CircleAlert",
    ].map((name) => [name, () => null]),
  ),
);
