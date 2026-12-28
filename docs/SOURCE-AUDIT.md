# Source audit

Static inventory of 92 TypeScript modules in the mobile source tree at revision 493d8a7. Import counts include literal dynamic imports. A zero count can mean config, tooling or native setup.

## Dependencies

| Package | Host range | Importing modules | Library decision |
|---|---|---:|---|
| @e965/xlsx | ^0.20.3 | 1 | Excluded |
| @expo-google-fonts/manrope | ^0.4.3 | 5 | Host font adapter |
| @expo/ui | ~58.1.1 | 0 | Excluded |
| @maplibre/maplibre-react-native | ^11.5.2 | 1 | Excluded |
| @react-native-async-storage/async-storage | 2.2.0 | 4 | Excluded |
| @react-native-community/netinfo | 12.0.1 | 1 | Excluded |
| @reduxjs/toolkit | ^2.16.0 | 1 | Excluded |
| axios | ^1.22.0 | 2 | Excluded |
| expo | ^58.1.2 | 2 | Development only |
| expo-constants | ~58.0.16 | 1 | Excluded |
| expo-crypto | ~58.0.9 | 5 | Excluded |
| expo-dev-client | ~58.0.22 | 0 | Excluded |
| expo-device | ~58.0.5 | 0 | Excluded |
| expo-file-system | ~58.0.17 | 4 | Excluded |
| expo-font | ~58.0.12 | 1 | Excluded |
| expo-glass-effect | ~58.0.6 | 0 | Excluded |
| expo-image | ~58.0.19 | 0 | Excluded |
| expo-image-picker | ~58.0.10 | 1 | Excluded |
| expo-linking | ~58.0.17 | 0 | Excluded |
| expo-local-authentication | ~58.0.3 | 1 | Excluded |
| expo-location | ~58.0.24 | 3 | Excluded |
| expo-notifications | ~58.1.11 | 1 | Excluded |
| expo-print | ~58.0.9 | 2 | Excluded |
| expo-router | ~58.0.35 | 11 | Excluded |
| expo-screen-capture | ~58.0.6 | 1 | Excluded |
| expo-secure-store | ~58.0.4 | 2 | Excluded |
| expo-sharing | ~58.0.24 | 3 | Excluded |
| expo-speech-recognition | ^58.2.0 | 1 | Excluded |
| expo-splash-screen | ~58.0.15 | 0 | Excluded |
| expo-status-bar | ~58.0.6 | 1 | Excluded |
| expo-symbols | ~58.0.5 | 0 | Excluded |
| expo-system-ui | ~58.0.7 | 0 | Excluded |
| expo-text-extractor | ^2.0.0 | 1 | Excluded |
| expo-web-browser | ~58.1.0 | 0 | Excluded |
| lucide-react-native | ^1.90.0 | 14 | Peer |
| react | 19.3.0 | 46 | Peer |
| react-dom | 19.3.0 | 0 | Excluded |
| react-native | 0.88.2 | 48 | Peer |
| react-native-gesture-handler | ~3.3.0 | 0 | Excluded |
| react-native-maps | 1.29.11 | 1 | Excluded |
| react-native-reanimated | 4.7.1 | 0 | Excluded |
| react-native-safe-area-context | ~5.11.1 | 8 | Peer |
| react-native-screens | ~4.31.0 | 0 | Excluded |
| react-native-svg | 15.16.0 | 3 | Peer |
| react-native-web | ~0.21.0 | 0 | Excluded |
| react-native-webview | 14.0.1 | 1 | Excluded |
| react-native-worklets | 0.13.0 | 0 | Excluded |
| react-redux | ^9.3.1 | 2 | Excluded |
| yup | ^1.7.1 | 2 | Excluded |
| @testing-library/react-native | 14.1.1 | 0 | Development only |
| @types/jest | 30.0.0 | 0 | Development only |
| @types/react | ~19.3.0 | 0 | Development only |
| eslint | ^9.39.5 | 0 | Development only |
| eslint-config-expo | ~58.0.4 | 0 | Development only |
| jest | ~30.5.2 | 0 | Development only |
| jest-expo | ~58.0.16 | 0 | Development only |
| react-test-renderer | 19.2.3 | 0 | Excluded |
| typescript | ~6.0.3 | 0 | Development only |

## Modules

| Source | Named declarations | Imports by basename |
|---|---|---|
| app/_layout.tsx | Layout | CashStatus, palette, LiveSharing, translate, SubscriptionNotices, useSessionLock, Skeleton, expo-font, typography, expo-router, react, api, react-redux, expo-status-bar, react-native, store, workspaceNavigation, feedback |
| app/index.tsx | Home | palette, Skeleton, react-native-safe-area-context, react-native, kit, Auth, Dashboard, store |
| app/workspace/[section].tsx | Workspace | palette, Skeleton, react, react-native, expo-router, kit, navigation, workspaceNavigation, store, Records, Dashboard, CustomerMap, Loans, Profile, LiveSharing, DayManagement, AuditLogs, Reports |
| components/AppearanceSettings.tsx | AppearanceSettings | react, react-native, appearance, palette, store, translate, kit |
| components/BackupHistory.tsx | BackupHistory | palette, expo-router, react, react-native, useData, translate, kit, Skeleton |
| components/CashStatus.tsx | CashStatus | react, feedback, react-native, store, cashQueue, kit |
| components/CustomerMapView.tsx | CustomerPin, NativeProps, CustomerMapView | react, react-native, mapsConfigured, api, palette, Skeleton, mapDistance, GoogleCustomerMap, MapLibreCustomerMap |
| components/CustomerPinDetails.tsx | CustomerPinDetails | palette, PhoneLink, react-native, react-native-safe-area-context, lucide-react-native, kit, LoanStatusLegend, workspaceNavigation, translate, loanPlan, recordDefinitions |
| components/DateField.tsx | DateField | palette, lucide-react-native, react, react-native, kit, store, translate |
| components/ExportColumns.tsx | ExportColumns | palette, react, react-native, translate, exportColumns |
| components/FinanceIcon.tsx | FinanceIcon, financeIcon | react-native-svg |
| components/GoogleCustomerMap.tsx | GoogleCustomerMap | mapsConfigured, react-native, react-native-maps, react, palette, PinIcon, CustomerMapView, mapDistance |
| components/KeyboardScrollView.tsx | RevealField, keyboardAdjustment, KeyboardScrollView | react, react-native |
| components/LiveSharing.tsx | SharingProvider, useStopSharing, Tracking, TeamLocations | systemPermission, mapsConfigured, palette, react, react-native, expo-router, expo-location, api, useData, store, livePosition, kit, CustomerMapView |
| components/LoanActivity.tsx | LoanActivityList, LoanActivityRow | palette, react, react-native, kit, workspaceNavigation, translate |
| components/LoanStatusLegend.tsx | LoanStatusLegend, otherPinColor | palette, react-native-svg, react-native, translate, loanPins |
| components/MapLibreCustomerMap.tsx | MapLibreCustomerMap | maplibre-react-native, react-native, mapDistance, PinIcon, CustomerMapView |
| components/Pagination.tsx | Pagination, PaginatedList | palette, react, react-native, kit, translate |
| components/PhoneLink.tsx | PhoneLink | palette, react-native, translate |
| components/PinIcon.tsx | PinIcon | palette, react-native-svg, CustomerMapView |
| components/Portfolio.tsx | CollectionChart, PortfolioReturn | palette, react, react-native, dates, recordDefinitions, portfolio, translate, kit, DateField |
| components/RecentCollections.tsx | RecentCollection, RecentCollections | palette, react, react-native, kit, LoanActivity, Skeleton, translate |
| components/ReferenceScanner.tsx | ReferenceScanner | systemPermission, palette, react, expo, lucide-react-native, kit, translate, paymentReference, expo-image-picker, expo-text-extractor, expo-file-system |
| components/Skeleton.tsx | SkeletonKind, Skeleton | react, react-native, palette, translate |
| components/SubscriptionBanner.tsx | NoticeCard, SubscriptionBanner | palette, react-native, noticeContext, subscriptionAlerts, translate, kit |
| components/SubscriptionNotices.tsx | NoticeProvider | palette, Pagination, async-storage, expo-router, react, react-native, react-native-safe-area-context, dates, SubscriptionBanner, noticeContext, subscriptionAlerts, subscriptionReminders, store, useData, translate, kit, Skeleton |
| components/VoiceSearch.tsx | VoiceSearch | systemPermission, react, react-native, lucide-react-native, store, palette, translate, feedback, expo-speech-recognition |
| components/feedback.tsx | useConfirm, useToast, ToastProvider | KeyboardScrollView, palette, lucide-react-native, react, react-native, react-native-safe-area-context, translate, kit |
| components/kit.tsx | Screen, Card, SectionTitle, Body, Muted, ErrorText, StatusBadge, RecordCardSummary, FilterButton, fieldHeights, Field, AmountField, Select, ClearButton, Action, money, dateText, RadioButton | palette, KeyboardScrollView, FinanceIcon, amountInput, lucide-react-native, react, dates, react-native, translate |
| components/typography.ts | fonts | 400Regular, 500Medium, 600SemiBold, 700Bold, 800ExtraBold |
| components/workspaceNavigation.tsx | openWorkspace, workspaceIcons, serviceSections, WorkspaceNavigation, WorkspaceHeader | palette, store, noticeContext, react, expo-router, lucide-react-native, FinanceIcon, organizationLogo, react-native, react-native-safe-area-context, navigation, translate |
| features/Assignments.tsx | Assignments | palette, react, react-native, kit, DateField, feedback, useData, api, store, assignments |
| features/AuditLogs.tsx | AuditLogs | palette, Pagination, navigation, react, react-native, expo-router, expo-crypto, expo-file-system, expo-sharing, kit, feedback, DateField, Skeleton, api, useData, translate, store, dates, loanPlan, roles, recordDefinitions, reportDocument |
| features/Auth.tsx | LanguageAction, Unlock, SignIn, ChangePassword | feedback, react, palette, KeyboardScrollView, react-native, react-native-safe-area-context, kit, api, store, translate, validation |
| features/CollectionSummary.tsx | CollectionSummary | useCollectionSummary, palette, ExportColumns, exportColumns, Pagination, expo-print, DateField, dates, loanPlan, react, react-native, expo-crypto, expo-file-system, expo-sharing, Skeleton, kit, translate, api |
| features/CustomerMap.tsx | CustomerMap | systemPermission, mapsConfigured, palette, lucide-react-native, react-native-safe-area-context, react, react-native, LoanStatusLegend, CustomerPinDetails, CustomerMapView, expo-location, kit, mapDistance, api, workspaceNavigation, translate, useData, Records, recordDefinitions |
| features/Dashboard.tsx | Dashboard | palette, SubscriptionBanner, BackupHistory, workDays, LoanActivity, Portfolio, dates, portfolio, RecentCollections, Skeleton, lucide-react-native, expo-router, react, react-native, kit, navigation, workspaceNavigation, store, translate, useData, Records, recordDefinitions, CustomerMap |
| features/DayManagement.tsx | DayManagement | palette, LiveSharing, Pagination, navigation, react, react-native, expo-router, kit, lucide-react-native, dates, DateField, Skeleton, feedback, api, useData, translate, loanPlan, store, Recoveries, workDays, recordDefinitions |
| features/LoanEditor.tsx | LoanEditor | palette, disbursement, LoanPenalty, penalties, propertyLoan, react, react-native, lucide-react-native, DateField, feedback, kit, api, amountInput, loanPlan, store, translate, recordDefinitions |
| features/LoanPenalty.tsx | PenaltyFields, LoanPenalty | palette, react-native, react, kit, penalties, api, useData, store, recordDefinitions |
| features/Loans.tsx | PaymentForm, QuickCollection, Loans | CashStatus, cashQueue, VoiceSearch, palette, paymentSplit, penalties, LoanPenalty, PropertyPanel, propertyLoan, Preclosure, Pagination, PhoneLink, useCollectionReceipt, ReferenceScanner, FinanceIcon, feedback, lucide-react-native, loanPlan, LoanEditor, expo-router, react, react-native, kit, api, navigation, store, useData, translate, loanAmounts, validation, recordDefinitions, Records |
| features/MySubscription.tsx | MySubscription | palette, react, react-native, kit, useData, translate |
| features/Preclosure.tsx | Closure, closureOf, Preclosure | propertyLoan, react, kit, feedback, api, useCollectionReceipt, recordDefinitions, store |
| features/Profile.tsx | Profile | MySubscription, feedback, AppearanceSettings, lucide-react-native, palette, Assignments, Skeleton, react, react-native, noticeContext, subscriptionReminders, kit, api, store, roles, useData, translate, Auth, Records |
| features/PropertyPanel.tsx | PropertyPanel | palette, react-native, react, kit, api, propertyLoan, recordDefinitions |
| features/Records.tsx | Batch, FetchState, RecordEditor, Records | systemPermission, navigation, expenseOptions, palette, Assignments, Pagination, noticeContext, PhoneLink, directory, Skeleton, FinanceIcon, feedback, DateField, lucide-react-native, expo-crypto, dates, react, expo-router, react-native, expo-location, loanPlan, recordValidation, validation, roles, kit, api, store, useData, translate, recordDefinitions |
| features/Recoveries.tsx | Recoveries | palette, react, react-native, kit, feedback, translate, workDays, store |
| features/Reports.tsx | Reports | palette, ExportColumns, exportColumns, detailedReport, Pagination, CollectionSummary, navigation, Skeleton, FinanceIcon, expo-crypto, expo-file-system, expo-print, expo-sharing, react, react-native, react-native-safe-area-context, kit, api, dates, useData, translate, Records, recordDefinitions, DateField, store, reportDocument, react-native-webview |
| features/directory.ts | directories, directoryInfo, relationName, directoryStatus, directoryRows, expiryLabel | dates, roles, recordDefinitions |
| features/recordDefinitions.ts | Row, SectionName, FieldSpec, expenseTypes, amount, date, definitions | expenseOptions, roles, store |
| features/reportDocument.ts | Payment, Loan, reportEndpoints, ReportType, reportDate, pendingLoan, loanNumber, ReportRow, groupCollections, reportRows, csvCell, reportFields, exportLayout, reportMatrix, reportCsv, reportHtml, reportExcel | expenseOptions, reportAmounts, xlsx, kit, loanPlan, recordDefinitions |
| features/useCollectionReceipt.ts | useCollectionReceipt | paymentSplit, react-native, feedback, kit, translate, recordDefinitions, receiptPhone |
| lib/amountInput.ts | normalizeAmountInput, formatAmountInput | — |
| lib/api.ts | apiConfigured, activeCredential, clearReadCache, setConnected, setCredential, api, read, message | axios |
| lib/appearance.ts | Theme, Appearance, themes | — |
| lib/assignments.ts | Person, AssignedCustomer, durationHint, Assignment, AssignmentData, replacements, replacementLabel, assignmentPath, dayLabel, assignmentStatus, assignmentPeriod, matchingCustomers, AssignmentAction, labels, Change, customerCount, explain, returnSummary, returnComplete, returnLabel, assignmentReasons | — |
| lib/cashQueue.ts | subscribeCash, owner, pendingCash, syncCash, logCashReview, collectCash, cashId | async-storage, expo-secure-store, expo-crypto, api, store, recordDefinitions |
| lib/dates.ts | calendarDate, indiaMidnight, addMonths, addDays | — |
| lib/detailedReport.ts | reportPath, useDetailedReport | react |
| lib/disbursement.ts | disbursement, upfrontError | — |
| lib/expenseOptions.ts | ExpenseOptions, ExpenseBreakdown, ExpenseEvent, modes, sources, expenseSourceOptions, duplicateMessage, expenseCards, defaultExpenses | — |
| lib/exportColumns.ts | summaryColumns, useExportColumns | react |
| lib/livePosition.ts | Position, mapLink, positionDetail, Employee, trackingView | — |
| lib/loanAmounts.ts | paymentAmounts, initialPaymentAmount | propertyLoan, recordDefinitions |
| lib/loanPins.ts | statuses, colors, Status, loanBreakdown, pinColors | — |
| lib/loanPlan.ts | collectionTypes, collectionName, todayInIndia, initialPlan, LoanPlan, calculatePlan, planSubmission | recordDefinitions, dates |
| lib/mapDistance.ts | MapCoordinate, straightLineDistance, RoadRoute, fetchRoute, formatTravelTime | mapsConfigured, api |
| lib/mapsConfigured.ts | expoGo, useGoogleProvider, mapsConfigured | expo, expo-constants, react-native |
| lib/navigation.ts | sections, Section, premiumAccess, allowed, canAddLoan | — |
| lib/noticeContext.ts | NoticeContext, useNotices | react, subscriptionAlerts |
| lib/organizationLogo.ts | logoKind | — |
| lib/palette.ts | classic, palettes, paletteKey, ThemeContext, usePalette, themedStyles | appearance, react |
| lib/paymentReference.ts | referenceCandidates | — |
| lib/paymentSplit.ts | paymentTotal, penaltyLimit | — |
| lib/penalties.ts | PenaltyRule, PenaltySummary, blankPenalty, penaltyError, penaltyHelp, penaltyDisplay | — |
| lib/portfolio.ts | DailyCollections, PortfolioTotals, collectionSeries, projectedReturn, BranchCollections, BranchExpenses, expenseBreakdown | dates |
| lib/propertyLoan.ts | emptyProperty, PropertyDetails, propertyFields, vehicleTypes, collateralHint, fieldsFor, requiredField, loanTypeOf, selectCollateral, custodyOptions, kinds, repaymentHelp, repaymentOptions, loanOptions, loanTypeLabel, propertyError, propertyOf, interestOnly, interestBalance, monthlyInterest, collateralRows, documentForm, custodyAction | — |
| lib/receiptPhone.ts | receiptPhone | — |
| lib/recordValidation.ts | recordSchema | organizationLogo, yup, recordDefinitions, dates, validation |
| lib/reportAmounts.ts | isDetailAmount, reportAmountCell | — |
| lib/roles.ts | roleLabel, managedRoles | — |
| lib/store.ts | Role, Language, User, store, refreshPermissions, useAccount, saveDarkMode, saveAppearance, updateSessionName, observeNetwork, changeLanguage, lockSession, clearSession, restoreSession, configureDeviceUnlock, unlockSession, login, logout | appearance, toolkit, react-redux, async-storage, expo-secure-store, netinfo, axios, react-native, expo-local-authentication, api |
| lib/subscriptionAlerts.ts | Subscription, History, emptyHistory, Notice, visibleSubscriptions, subscriptionNotices, headings, displayDate, noticeMessage, reminderTimes | dates |
| lib/subscriptionReminders.ts | enableReminders, syncReminders, clearReminders | systemPermission, async-storage, react-native, expo-notifications, subscriptionAlerts |
| lib/systemPermission.ts | requestPermission, pendingPermission | — |
| lib/tamil.ts | tamil | — |
| lib/translate.ts | useTranslate | tamil, store |
| lib/useCollectionSummary.ts | useCollectionSummary | react |
| lib/useData.ts | useData | react, api |
| lib/useSessionLock.ts | lockDelay, useSessionLock | react, react-native, systemPermission, expo-screen-capture, store |
| lib/validation.ts | passwordStrength, fieldErrors, credentials, payment, passwordChange | yup |
| lib/workDays.ts | WorkDay, DayReport, paise, reconcile, RecoveryTotals, recoveryLabels, RecoveryCase, RecoveryReport | — |
