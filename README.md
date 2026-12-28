# react-native-ui-flux

Native TypeScript components for Android and iOS. This internal 0.1.0 preview targets Expo SDK 58, React 19.3 and React Native 0.88.2. Distribution requires authorization. The library uses the host's React runtime, native modules, language and navigation.

## Install in a host app

From an Expo 58 project with React 19.3 and React Native 0.88.2 installed, run

```sh
npx expo install react-native-svg react-native-safe-area-context
npm install lucide-react-native@1.90.0
npm install ../react-native-ui-flux/artifacts/react-native-ui-flux-0.1.0.tgz
```

The peer ranges are React ^19.3.0, React Native >=0.88.2 and <0.89, react-native-svg ^15.16.0, react-native-safe-area-context ^5.11.1 and lucide-react-native ^1.90.0. Use one copy of each. This package adds no Expo plugin, permissions, fonts, credentials or networking. Place SafeAreaProvider once at the application root. If adding native peers to a custom development client, rebuild it. Bare React Native hosts need native autolinking and a CocoaPods install on iOS. Use a matching native runtime with Intl.DateTimeFormat.

## First screen

The host supplies a complete dictionary. Replace the sample copy with your app's localized strings, including accessibility labels. Render child components that call hooks inside the providers.

```tsx
import { useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider, ToastProvider, Screen, Card, Field, Button, useToast,
  type Labels, type ThemeOverrides } from 'react-native-ui-flux';

const labels: Labels = {
  loading: 'Loading', filters: 'Filters', clear: name => 'Clear ' + name,
  showPassword: 'Show password', hidePassword: 'Hide password',
  select: 'Select', close: 'Close', dismiss: 'Dismiss notification',
  reason: 'Reason', customReason: 'Custom reason', required: 'Required',
  previous: 'Previous', next: 'Next', pageSize: 'Records per page',
  selectDate: 'Select date', previousMonth: 'Previous month', nextMonth: 'Next month'
};
const brand: ThemeOverrides = {
  colors: { primaryFill: '#6542a5', accent: '#9461da' },
  spacing: { card: 20 }, borders: { width: 1 }, radius: { button: 12 },
  sizes: { button: 50 }, shadows: { card: '0 2px 8px #00000010' },
  typography: { heavy: { fontWeight: '800' } },
  variants: { secondary: { borderWidth: 1, borderColor: '#9461da' } }
};
function Item() {
  const [name, change] = useState('');
  const toast = useToast();
  return <Screen title="Catalog"><Card>
    <Field label="Item name" value={name} onChangeText={change} clearable />
    <Button label="Preview" disabled={!name.trim()} onPress={() => toast(name)} />
  </Card></Screen>;
}
export default function App() {
  return <SafeAreaProvider><ThemeProvider labels={labels} overrides={brand} mode="system">
    <ToastProvider><SafeAreaView style={{flex:1}}><Item /></SafeAreaView></ToastProvider>
  </ThemeProvider></SafeAreaProvider>;
}
```

## API guide

Import from the package root. Component prop types follow the component name with a Props suffix. The declaration files describe all supported options.

| Area | Exports and behavior |
|---|---|
| Theme | ThemeProvider, createTheme, defaultTheme, useTheme, useLabels, palettes. Choose classic, modern or ink and light, dark or system. The default is classic light. Overrides merge by token, then darkOverrides apply in dark mode. Replace a typography or variant style as a unit. |
| Layout | Screen is a keyboard-aware scrolling layout. Header takes title, subtitle and action. Card, SectionTitle, Body, Muted and ErrorText accept style overrides. KeyboardScrollView can be used independently. |
| Inputs | Field (Input) supports secure entry, clear, search, hints and errors. AmountField is controlled decimal text with two fractional digits and western or indian grouping. It does not perform monetary arithmetic. DateField takes YYYY-MM-DD or an empty value, locale and optional today, minimum and maximum. |
| Choice | Select accepts string value/label pairs. Set autoSelectSingle to false for explicit selection. Use filter and an empty first option for resetting. RadioButton, Checkbox, FilterButton and ClearButton are controlled. |
| Actions | Action (Button) supports primary, secondary and destructive variants, icons, busy, disabled, style and textStyle. |
| Records | StatusBadge (Badge) takes success, warning or danger tone. RecordCardSummary is controlled by expanded and onPress. Pagination is one-based. PaginatedList slices local arrays and expects keyed children. Use a host FlatList for large virtualized data. |
| Feedback | Loader and Skeleton announce progress. Skeleton respects reduced motion. Dialog and BottomSheet accept visible, onClose, title, footer and children. ToastProvider supplies useToast and useConfirm. ConfirmationDialog is also usable directly. |
| Utilities | keyboardAdjustment, formatAmountInput, normalizeAmountInput, fieldHeights and useSelection(scope, fields). Selection lives in component memory. |

Pass translated text directly to controls and dialogs. For custom fonts, load the files in the host and supply typography styles for regular, medium, semibold, bold and heavy. Each token accepts React Native TextStyle. Keep the theme object stable between renders. Screen is already scrollable. Put an app-level safe area around it.

## Develop and verify

Use Node 26 and npm 11 as tested. From the repository root run

```sh
npm ci
npm run check
cd example
npm start
```

The check runs typechecking, React Native Testing Library, a clean TypeScript build via npm pack, package content checks, an isolated example install, peer resolution checks, example typechecking, both Expo exports and lint. The example intentionally installs the tarball with --no-save. Running npm ci again in example removes that installation. Run npm run pack:local and npm run verify:example from the library root after changes. Use npm run android or npm run ios inside example for native builds with an appropriate SDK.

The TypeScript compiler emits CommonJS and declarations under dist. Metro resolves the package root through its react-native condition. No native binaries or runtimes are bundled. The repository includes the inventory, migration, publishing and verification guides in docs. No command publishes automatically.
