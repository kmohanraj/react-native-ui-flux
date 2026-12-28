# Extraction decisions

The [source audit](SOURCE-AUDIT.md) lists all 92 source modules, exported declarations, import relationships and package dependencies. The 28 files below make up the original components directory. The application keeps its originals until migration approval.

| Original module | Library boundary |
|---|---|
| kit | Direct extraction of Screen, Card, Body, SectionTitle, Muted, ErrorText, StatusBadge, RecordCardSummary, FilterButton, Field, AmountField, Select, ClearButton, Action and RadioButton. Split Header from Screen. Host supplies status tone and localized text. |
| KeyboardScrollView | Retain keyboard overlap measurement, focus reveal and listener cleanup. Forward consumer scroll and layout callbacks. |
| DateField | Reuse calendar grid and date controls. Host chooses locale and business date. |
| Pagination | Retain numbered navigation, selectable page sizes and generic item rendering. |
| Skeleton | Retain nine shapes and reduced-motion behavior. Add standalone Loader using the original activity indicator pattern. |
| feedback | Retain toast, modal keyboard handling, destructive confirmation and optional reason collection. Replace fixed reason words with labels and customOption. |
| ExportColumns | Extract Checkbox and useSelection from row behavior and lib/exportColumns. Keep export field definitions and validation in the product. |
| workspaceNavigation | Adapt sheet, handle and close control into BottomSheet. Keep routing, account branding, roles and icons in the app. |
| SubscriptionNotices | Reuse sheet layout, preserve notice feed, history and polling only in the app. |
| AppearanceSettings | Extract palette primitives, leave previews, persistence and organization access in the host. |
| typography | Host loads licensed Manrope weights. Default to system fonts in the library. |
| FinanceIcon, PinIcon | Exclude product artwork. Use peer Lucide controls and optional action icon slots. |
| BackupHistory, CashStatus | Keep server job, cash queue and connectivity behavior private to the host. |
| CustomerMapView, CustomerPinDetails, GoogleCustomerMap, MapLibreCustomerMap | Keep map providers, customer records and tokens out of the UI package. |
| LiveSharing, VoiceSearch, ReferenceScanner | Keep sensor permissions, user consent, camera, OCR and speech integration in each host. |
| LoanActivity, LoanStatusLegend, Portfolio, RecentCollections | Keep calculations, payment presentation and report schemas in feature screens. Recompose using lists, badges and cards. |
| SubscriptionBanner | Host owns renewal policy, status and notice routing. |
| PhoneLink | Keep number validation and OS dialing in the app. Use a callback from a host link. |

## Utilities, hooks and assets

- Reused palette colors from lib/palette, the input editing algorithm in lib/amountInput and scope-based selection from lib/exportColumns. Layout and colors are independent of persisted theme selection. The confirmation panel and select overlay also inform Dialog.
- Date presentation now accepts locale and device-local today. Business time zones, currency symbols, phone rules, financial rounding and receipt templates stay outside. There is no fixed translation table.
- useSessionLock, useData, useCollectionSummary, useCollectionReceipt, authentication, async storage, validation schemas, map keys, exports and role policies stay with the app. No feature screen or router entry was copied.
- No app-owned image, font file, document or icon path was packaged. No native project, application manifest, environment file or test fixture is distributed. Only the library source is compiled.
- Library build uses TypeScript without bundling. The runtime peers provide UI, icons, SVG and safe insets. Expo is used for development and demo verification only.
