import { useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import {
  ThemeProvider,
  ToastProvider,
  Screen,
  SectionTitle,
  Body,
  Muted,
  Checkbox,
  Field,
  Select,
  DateField,
  Button,
  Card,
  RadioButton,
  BottomSheet,
  Dialog,
  StatusBadge,
  FilterButton,
  RecordCardSummary,
  PaginatedList,
  Skeleton,
  Loader,
  useConfirm,
  useToast,
  useTheme,
  type ThemeOverrides,
  type Labels,
  type Preset,
} from "react-native-ui-flux";
import { labels } from "./labels";
const copy: Labels = labels;
const brand: ThemeOverrides = {
  colors: { primaryFill: "#6542a5", accent: "#9461da" },
  radius: { card: 18, button: 12 },
  spacing: { gap: 14 },
};
export default function App() {
  const [dark, setDark] = useState(false);
  const [preset, setPreset] = useState<Preset>("classic");
  const [custom, setCustom] = useState(true);
  return (
    <SafeAreaProvider>
      <ThemeProvider
        labels={copy}
        preset={preset}
        mode={dark ? "dark" : "light"}
        overrides={custom ? brand : undefined}
      >
        <ToastProvider>
          <Gallery
            {...{ dark, setDark, preset, setPreset, custom, setCustom }}
          />
        </ToastProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
function Gallery({
  dark,
  setDark,
  preset,
  setPreset,
  custom,
  setCustom,
}: {
  dark: boolean;
  setDark: (on: boolean) => void;
  preset: Preset;
  setPreset: (value: Preset) => void;
  custom: boolean;
  setCustom: (on: boolean) => void;
}) {
  const { colors } = useTheme();
  const toast = useToast();
  const confirm = useConfirm();
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [size, setSize] = useState("");
  const [sheet, setSheet] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [expanded, setExpanded] = useState(false);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <Screen
        title="Studio supplies"
        subtitle="Small Business Manager"
        action={
          <FilterButton
            active={!!size}
            expanded={sheet}
            onPress={() => setSheet(true)}
          />
        }
      >
        <Card>
          <SectionTitle>Appearance</SectionTitle>
          <Checkbox label="Dark mode" checked={dark} onChange={setDark} />
          <Checkbox
            label="Studio purple"
            checked={custom}
            onChange={setCustom}
          />
          {(["classic", "modern", "ink"] as const).map((id) => (
            <RadioButton
              key={id}
              label={id}
              checked={preset === id}
              onSelect={() => setPreset(id)}
            />
          ))}
        </Card>
        <Card>
          <SectionTitle>New item</SectionTitle>
          <Field
            label="Item name"
            required
            value={name}
            onChangeText={setName}
            clearable
          />
          <DateField
            label="Delivery"
            value={date}
            onChange={setDate}
            onClear={() => setDate("")}
          />
          <Button
            label="Review item"
            disabled={!name.trim()}
            onPress={() =>
              confirm({
                title: "Save item?",
                details: name,
                message: date || "No delivery date",
                action: "Save",
                cancel: "Cancel",
                onConfirm: () => toast("Saved in this preview"),
              })
            }
          />
          <Button
            label="About this preview"
            secondary
            onPress={() => setDialog(true)}
          />
        </Card>
        <Card>
          <RecordCardSummary
            title="Paper samples"
            subtitle="Stationery"
            status="Ready"
            expanded={expanded}
            onPress={() => setExpanded(!expanded)}
          >
            {expanded && <Body>Three paper weights are in stock.</Body>}
          </RecordCardSummary>
        </Card>
        <Card>
          <SectionTitle>Availability</SectionTitle>
          <StatusBadge value="Low stock" tone="warning" />
          <Skeleton kind="row" />
          <Loader />
        </Card>
        <Card>
          <SectionTitle>Catalog</SectionTitle>
          <PaginatedList items={Array.from({ length: 24 }, (_, i) => i + 1)}>
            {(n) => <Muted key={n}>Sample {n}</Muted>}
          </PaginatedList>
        </Card>
        <BottomSheet
          visible={sheet}
          title="Filters"
          onClose={() => setSheet(false)}
        >
          <Select
            label="Size"
            filter
            value={size}
            onChange={setSize}
            options={[
              { value: "", label: "All" },
              { value: "s", label: "Small" },
              { value: "l", label: "Large" },
            ]}
          />
        </BottomSheet>
        <Dialog
          title="Component preview"
          visible={dialog}
          onClose={() => setDialog(false)}
        >
          <Body>Changes stay on this screen.</Body>
        </Dialog>
      </Screen>
    </SafeAreaView>
  );
}
