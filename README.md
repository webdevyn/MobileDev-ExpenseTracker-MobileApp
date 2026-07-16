# Expense Tracker - Mobile App

A powerful and intuitive cross-platform mobile application for tracking expenses, managing budgets, and visualizing spending patterns. Built with React Native, TypeScript, and Expo for seamless performance on iOS, Android, and Web.

Track your finances with ease. Categorize expenses, set budgets, generate reports, and gain insights into your spending habits with this modern, user-friendly expense tracking solution.

## 🎯 Features

- **Expense Management** - Add, edit, and delete expenses with custom categories
- **Budget Tracking** - Set monthly budgets and monitor spending against limits
- **Categories** - Organize expenses with predefined and custom categories
- **Data Visualization** - Visual charts and graphs for spending insights
- **Monthly Reports** - Generate detailed expense reports and summaries
- **Multi-Platform** - Works seamlessly on iOS, Android, and Web
- **Offline Support** - Create and manage expenses offline, sync when connected
- **Search & Filter** - Find expenses quickly by date, category, or amount
- **Dark Mode** - Beautiful dark mode support for better usability
- **Notifications** - Budget alerts and spending reminders

## 🛠 Tech Stack

### Frontend Framework
- **React 19.0** - UI library for building interactive interfaces
- **React Native 0.79** - Cross-platform mobile framework
- **TypeScript** - Type-safe JavaScript for better code quality
- **Expo 53.0** - Managed React Native development platform

### Navigation & UI
- **Expo Router 5.1** - File-based routing system
- **React Navigation 7.1** - Navigation library with bottom tab support
- **Expo Vector Icons** - Comprehensive icon library
- **React Native Reanimated 3.17** - Smooth animations
- **React Native Gesture Handler 2.24** - Gesture recognition

### Utilities & Features
- **Expo Haptics** - Haptic feedback for user interactions
- **Expo Image** - Optimized image handling
- **Expo Blur** - Blur effects for UI components
- **React Native Safe Area** - Safe area handling for notched devices
- **React Native Screens** - Native screen handling

### Development Tools
- **TypeScript 5.8** - Static type checking
- **ESLint 9.25** - Code quality and linting
- **Babel 7.25** - JavaScript transpiler

## 📁 Project Structure

```
MobileDev-ExpenseTracker-MobileApp/
├── app/                          # Main application directory
│   ├── (tabs)/                   # Tab-based navigation screens
│   │   ├── index.tsx             # Home/Dashboard screen
│   │   ├── expenses.tsx          # Expenses list screen
│   │   ├── budget.tsx            # Budget management screen
│   │   ├── reports.tsx           # Reports and analytics screen
│   │   └── settings.tsx          # Settings screen
│   ├── _layout.tsx               # Root layout configuration
│   └── components/               # Reusable components
│       ├── ExpenseCard.tsx       # Expense item component
│       ├── CategoryIcon.tsx      # Category icon component
│       ├── Chart.tsx             # Data visualization
│       └── BudgetAlert.tsx       # Budget warning component
├── app-example/                  # Starter code reference
├── assets/                       # Images, icons, and static files
├── scripts/                      # Utility scripts
├── package.json                  # Project dependencies
├── app.json                      # Expo configuration
├── tsconfig.json                 # TypeScript configuration
├── .eslintrc.js                  # ESLint configuration
└── README.md                     # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Expo CLI (install globally: `npm install -g expo-cli`)
- iOS Simulator (macOS) or Android Studio Emulator
- Expo Go app (for testing on physical device)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/webdevyn/MobileDev-ExpenseTracker-MobileApp.git
cd MobileDev-ExpenseTracker-MobileApp
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the development server**

```bash
npm start
# or
npx expo start
```

### Running on Different Platforms

#### iOS Simulator (macOS only)

```bash
npm run ios
# or
npx expo start --ios
```

Press `i` in the Expo CLI to open iOS Simulator

#### Android Emulator

```bash
npm run android
# or
npx expo start --android
```

Ensure Android Studio is installed and emulator is running

#### Web Browser

```bash
npm run web
# or
npx expo start --web
```

Opens automatically in your default browser at `http://localhost:19000`

#### Physical Device

1. Install Expo Go from App Store (iOS) or Play Store (Android)
2. Scan the QR code displayed in the terminal with your device camera
3. App opens automatically in Expo Go

## 📱 App Screens

### Dashboard / Home Screen
- Overview of total expenses for the month
- Budget summary and remaining balance
- Recent transactions
- Quick-add expense button
- Monthly spending trends chart

### Expenses Screen
- Paginated list of all expenses
- Filter by date range or category
- Search expenses
- Edit/delete options for each expense
- Expense details including category, amount, date, and notes

### Budget Screen
- Monthly budget settings
- Budget by category
- Visual progress bars for each budget
- Budget alerts and notifications
- History of budget changes

### Reports Screen
- Monthly expense summary
- Category breakdown with pie chart
- Spending trends over time
- Comparison month-to-month
- Export reports (PDF, CSV)
- Top spending categories

### Settings Screen
- Currency preferences
- Date format settings
- Notification preferences
- Data backup and restore
- Privacy settings
- About app information

## 💾 Data Management

### Local Storage
- Expenses are stored locally using device storage
- AsyncStorage for caching and preferences
- No data leaves your device without explicit action

### Expense Data Structure

```typescript
interface Expense {
  id: string;
  amount: number;
  category: string;
  date: Date;
  description: string;
  notes?: string;
  receipt?: string; // Optional image path
}

interface Budget {
  category: string;
  monthlyLimit: number;
  currentSpending: number;
  alerts: boolean;
}
```

### Categories

Default categories include:
- 🍔 Food & Dining
- 🚗 Transportation
- 🏠 Housing
- 🎬 Entertainment
- 🛍️ Shopping
- 💊 Health & Fitness
- 📚 Education
- 💼 Work
- 🎁 Gifts
- ✈️ Travel
- Other

Users can create custom categories.

## 🎨 UI Components

### ExpenseCard
Displays individual expense items with category icon, amount, date, and description.

```typescript
<ExpenseCard
  expense={expense}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>
```

### CategoryIcon
Renders category-specific icons with dynamic colors.

```typescript
<CategoryIcon category="food" size={32} />
```

### Chart
Displays expense data using charts (pie, bar, line).

```typescript
<Chart
  data={expenseData}
  type="pie"
  title="Spending by Category"
/>
```

### BudgetAlert
Shows warnings when spending approaches budget limits.

```typescript
<BudgetAlert category="food" spent={450} limit={500} />
```

## 🔧 Development

### Code Organization

- **TypeScript** - All code is written in TypeScript for type safety
- **Component-Based** - Reusable UI components
- **File-Based Routing** - Expo Router handles navigation automatically

### Running Linter

```bash
npm run lint
# or
npx expo lint
```

### Reset to Fresh Project

To start from scratch while keeping dependencies:

```bash
npm run reset-project
```

This moves starter code to `app-example/` and creates a fresh `app/` directory.

## 📊 Features Breakdown

### Expense Tracking
- ✅ Add expenses with category, amount, date, and notes
- ✅ Edit existing expenses
- ✅ Delete expenses with confirmation
- ✅ Attach receipts/images (optional)
- ✅ Search and filter by multiple criteria

### Budget Management
- ✅ Set monthly budgets per category
- ✅ Visual progress indicators
- ✅ Real-time spending updates
- ✅ Budget override warnings
- ✅ Historical budget tracking

### Analytics & Reports
- ✅ Monthly expense summaries
- ✅ Category-wise spending breakdown
- ✅ Trend analysis over time
- ✅ Comparison reports (month vs month)
- ✅ Export capabilities (PDF, CSV, JSON)

### User Experience
- ✅ Intuitive navigation with bottom tabs
- ✅ Dark mode support
- ✅ Haptic feedback for interactions
- ✅ Quick add expense button
- ✅ Responsive design for all screen sizes

## 🚀 Deployment

### Building for Production

#### iOS
```bash
eas build --platform ios
```

#### Android
```bash
eas build --platform android
```

#### Web
```bash
eas build --platform web
```

### App Store / Play Store Submission

1. Configure `app.json` with your app details
2. Set up app icons and splash screens in `assets/`
3. Run EAS build for respective platform
4. Submit through App Store Connect (iOS) or Google Play Console (Android)

For detailed instructions, see [Expo Deployment Documentation](https://docs.expo.dev/deploy/build-project/)

## 🧪 Testing

### Unit Testing (Recommended Setup)

```bash
npm install --save-dev jest @testing-library/react-native
```

### Running Tests

```bash
npm test
```

## 🐛 Troubleshooting

### App won't start

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### Emulator issues

```bash
# Restart Android Studio emulator
adb kill-server
adb start-server
npx expo start --android
```

### TypeScript errors

```bash
# Check TypeScript compilation
npx tsc --noEmit
```

### Port 19000 already in use

```bash
# Kill process using port 19000
npx expo start --port 19001
```

### Hot reload not working

- Clear Expo cache: `npx expo start -c`
- Restart development server

## 📚 Resources

- [Expo Documentation](https://docs.expo.dev/) - Complete Expo guide
- [React Native Docs](https://reactnative.dev/docs/getting-started) - React Native reference
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - TypeScript guide
- [React Navigation](https://reactnavigation.org/docs/getting-started) - Navigation documentation
- [Expo Router](https://docs.expo.dev/router/introduction/) - File-based routing guide

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

**Devyn Weir**
- GitHub: [@webdevyn](https://github.com/webdevyn)
- Portfolio: [webdevyn.github.io](https://webdevyn.github.io)

## 📞 Support

For issues, questions, or feature requests, please open a GitHub Issue or contact via the portfolio website.

---

**Last Updated**: July 16, 2026  
**Version**: 1.0.0  
**Status**: In Development 🚀  
**Platform**: iOS, Android, Web
