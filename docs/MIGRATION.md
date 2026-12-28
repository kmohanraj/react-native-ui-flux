# Adopt the package one screen at a time

## FinTracks

This is a proposal for the host team after approval. The host repository and its original components are not part of this package.

1. Review the inventory and approve the package license and version. Install the tested archive in a separate migration branch. Follow the peer checks in the README. Keep the application lockfile change independently reversible.
2. Keep the current SafeAreaProvider. Add ThemeProvider inside the host appearance and language boundary. Map the current theme id and device dark preference to preset and mode. Build the Labels dictionary from the host translator and the sample in example/labels.ts. Localize each clear action with its field label. Continue loading fonts in the app.
3. Start with a low-risk card. Keep existing data, role checks, callbacks and route transitions. Compare screenshots at small and large font scales for all six palette combinations in both languages.
4. Migrate fields and selectors with existing values, handlers and server errors. Keep validation, time zone rules and amounts in the host. Confirm that search clear, keyboard scrolling, password masking, disabled selection and dates work on both platforms.
5. Move the toast and confirmation hooks together with their provider. Do not call hooks from the original context under the package provider. Keep destructive actions and authorization in the host. Test cancellation, double taps, backgrounding and screen reader announcements.
6. Keep the previous code available for rollback. Switch only the approved imports back if a regression appears. Remove old components only after explicit approval and a search for remaining callers.

### Before

```tsx
import { Action, Card, Field, StatusBadge, money, dateText } from '../components/kit';
import { useToast } from '../components/feedback';
```

### After

```tsx
import { Action, Card, Field, StatusBadge, useToast } from 'react-native-ui-flux';
import { money, dateText } from '../components/kit';
```

A temporary local wrapper can preserve the host's status rules. For example, pass a localized label and an explicit tone instead of relying on string matching.

```tsx
<StatusBadge value={t(status)} tone={overdue ? 'danger' : pending ? 'warning' : 'success'} />
```

Keep the existing host-selected fonts with these overrides after loading the five weights.

```tsx
import type { ThemeOverrides } from 'react-native-ui-flux';

const fonts: ThemeOverrides = {
  typography: {
    regular: { fontFamily: 'Manrope_400Regular' },
    medium: { fontFamily: 'Manrope_500Medium' },
    semibold: { fontFamily: 'Manrope_600SemiBold' },
    bold: { fontFamily: 'Manrope_700Bold' },
    heavy: { fontFamily: 'Manrope_800ExtraBold' },
  }
};
```

```tsx
<ThemeProvider labels={labels} preset={theme} mode={darkMode ? 'dark' : 'light'} overrides={fonts}>
  <ToastProvider>{children}</ToastProvider>
</ThemeProvider>
```

- Pass grouping="indian" to AmountField for the previous grouping. Supply raw unsigned decimal text without currency symbols. Continue using host money formatting outside editable fields.
- DateField displays locale dates, accepts an ISO calendar day and defaults to device-local today. For India-based cutoffs pass today={calendarDate(new Date().toISOString())} and locale={language === 'ta' ? 'ta-IN' : 'en-IN'}.
- The supplied labels control overlay and accessibility copy. Translate action labels, options, errors and messages before passing them in. Supply customOption equal to the host's custom reason option when using reasonOptions.
- Header provides title, subtitle and action slots. Keep the account logo, navigation handlers and notification badge in the app. Keep screen-level permissions and data fetching outside this library.

## Small Business Manager

For local testing, use the example as the reference implementation. From the new app directory on the same Expo SDK run

```sh
npx expo install react-native-safe-area-context react-native-svg
npm install lucide-react-native@1.90.0 ../react-native-ui-flux/artifacts/react-native-ui-flux-0.1.0.tgz
```

After an authorized registry release, use npm install react-native-ui-flux@0.1.0 in place of the tarball. Use your own dictionary and host callbacks. The README includes a complete catalog screen. A separate theme can build on the ink palette.

```tsx
const shop = {
  colors: { primaryFill: '#6542a5', accent: '#7453bb', tint: '#f0eafe' },
  radius: { card: 18, button: 12 },
  spacing: { gap: 14 }
} satisfies ThemeOverrides;

<ThemeProvider labels={labels} preset="ink" mode="system" overrides={shop}
  darkOverrides={{ colors: { tint: '#302340', accent: '#d7b9ff' } }}>
  <ToastProvider>{children}</ToastProvider>
</ThemeProvider>
```

The example has no login or API requirement. Run it from the repo with npm ci, npm run check, then cd example and npm start.
