# ChatVerse Design Guidelines

## Architecture Decisions

### Authentication
**Auth Required** - ChatVerse is a social messaging app requiring user accounts and backend sync.

**Implementation:**
- Primary: Phone number verification (simulated for MVP)
- Include Apple Sign-In for iOS (App Store requirement)
- Include Google Sign-In for Android
- Mock auth flow with local state for prototype
- Login/signup screens with privacy policy & terms of service links
- Account screen features:
  - Profile photo upload
  - Display name and status
  - Log out (with confirmation alert)
  - Delete account (nested under Settings > Account > Delete with double confirmation)

### Navigation Architecture
**Tab Navigation** (5 tabs) - ChatVerse has distinct feature areas requiring quick access.

**Tab Bar Structure:**
1. **Chats** (Home) - List of conversations
2. **Status** - 24-hour disappearing stories
3. **New Chat** (Center FAB) - Core action for starting conversations
4. **Calls** - Call history
5. **Profile** - Settings and account management

## Screen Specifications

### 1. Splash Screen
- **Purpose:** Brand introduction and app loading
- **Layout:**
  - Animated ChatVerse logo (cyan gradient)
  - Centered vertically and horizontally
  - No header
  - Background: Gradient from #00BCD4 to #0097A7
- **Safe Area:** Full screen, no insets needed

### 2. Login/Registration
- **Purpose:** Phone verification and account setup
- **Layout:**
  - Custom transparent header
  - Scrollable form with:
    - Phone input with country code picker
    - Verification code input (6 digits)
    - Profile setup (photo, name, status)
  - Submit button below form
- **Safe Area:** 
  - Top: insets.top + Spacing.xl
  - Bottom: insets.bottom + Spacing.xl

### 3. Chats List (Main Screen)
- **Purpose:** View all conversations and search
- **Layout:**
  - Custom header with app title "ChatVerse" and search icon (right)
  - Search bar (collapsible, appears on icon tap)
  - FlatList/ScrollView with chat preview cards
  - Each card shows: avatar, name, last message preview, timestamp, unread badge
  - Floating Action Button (FAB) for new chat (if not using center tab)
- **Components:** Avatar, Text Preview, Badge, Timestamp
- **Safe Area:**
  - Top: headerHeight + Spacing.xl
  - Bottom: tabBarHeight + Spacing.xl

### 4. Individual Chat Screen
- **Purpose:** One-on-one messaging with media support
- **Layout:**
  - Custom header with back button (left), contact name/avatar (center), video/call icons (right)
  - Inverted FlatList for messages (scrolls from bottom)
  - Message bubbles: Sent (cyan #00BCD4, right-aligned), Received (grey #ECEFF1, left-aligned)
  - Message input bar at bottom with:
    - Attachment icon (left)
    - Text input (center, multiline, auto-grow up to 4 lines)
    - Send button (right, cyan, only visible when text present)
- **Components:** Message bubble, typing indicator, status icons (sent/delivered/read)
- **Safe Area:**
  - Top: headerHeight + Spacing.md
  - Bottom: insets.bottom + Spacing.md (no tab bar on this screen)

### 5. Contact List
- **Purpose:** Select contacts to start new chat
- **Layout:**
  - Default navigation header with "New Chat" title and cancel button (left)
  - Search bar (sticky at top)
  - Alphabetical sectioned list with contact cards
  - Each card: avatar, name, status/phone number
- **Safe Area:**
  - Top: headerHeight + Spacing.xl
  - Bottom: tabBarHeight + Spacing.xl

### 6. Status/Stories View
- **Purpose:** View 24-hour disappearing content
- **Layout:**
  - Custom header with back button
  - Horizontal scroll for story circles at top
  - Vertical scroll for story previews
  - "Add Status" card with camera icon
- **Safe Area:**
  - Top: insets.top + Spacing.xl (transparent header)
  - Bottom: tabBarHeight + Spacing.xl

### 7. Call Screen
- **Purpose:** Active voice/video call interface
- **Layout:**
  - Full screen with dark overlay
  - Contact avatar/video (center)
  - Call controls at bottom: mute, speaker, end call
  - Timer at top
- **Safe Area:** Full screen with custom insets for controls

### 8. Profile/Settings
- **Purpose:** User profile and app settings
- **Layout:**
  - Scrollable form
  - Profile section: avatar (tappable), name, status
  - Settings sections: Account, Chats, Notifications, Appearance (Dark/Light theme toggle)
  - Logout button at bottom
- **Safe Area:**
  - Top: headerHeight + Spacing.xl
  - Bottom: tabBarHeight + Spacing.xl

## Design System

### Color Palette
**Primary Colors:**
- Cyan Primary: `#00BCD4`
- Cyan Dark: `#0097A7`
- Cyan Light: `#80DEEA`

**Secondary Colors:**
- Blue Grey: `#607D8B`
- Blue Grey Dark: `#455A64`

**Neutral Colors:**
- Background Light: `#FFFFFF`
- Background Dark: `#121212`
- Message Received: `#ECEFF1`
- Text Primary: `#212121`
- Text Secondary: `#757575`

**Status Colors:**
- Online: `#4CAF50`
- Sent: `#9E9E9E` (single check)
- Delivered: `#9E9E9E` (double check)
- Read: `#00BCD4` (double check)

### Typography
**iOS:** San Francisco
**Android:** Roboto

**Sizes:**
- Header: 20px, Bold
- Title: 18px, Semi-bold
- Body: 16px, Regular
- Caption: 14px, Regular
- Small: 12px, Regular

### Visual Design
- **Border Radius:** 12px for cards, 20px for message bubbles
- **Icons:** Feather icons from @expo/vector-icons in cyan (#00BCD4) for primary actions
- **Elevation/Shadows:** 
  - Cards: shadowOffset {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 4
  - FAB: shadowOffset {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2
- **Spacing:** 8px base unit (xs: 4, sm: 8, md: 16, lg: 24, xl: 32)
- **Animations:** 200ms ease-in-out for press states, 300ms for screen transitions

### Interaction Design
- **Touchable Feedback:** All buttons show opacity: 0.7 when pressed
- **Swipe Actions:** Swipe right on chat preview to archive, swipe left for delete
- **Long Press:** Long press message for actions menu (reply, forward, delete, star)
- **Haptic Feedback:** Enabled for message send, delete, important actions
- **Typing Indicator:** Animated three dots in chat screen when contact is typing

### Assets Required
1. **App Icon:** Cyan chat bubble with gradient (#00BCD4 to #0097A7)
2. **Splash Logo:** Animated ChatVerse wordmark with icon
3. **Default Avatar:** 8 preset avatars in cyan-themed illustrations (abstract geometric patterns)
4. **Empty States:**
   - No chats: Chat bubble illustration with "Start a conversation"
   - No calls: Phone icon with "No calls yet"
   - No status: Camera icon with "Add your first status"
5. **Status Icons:** Check marks for message status (sent, delivered, read)

### Accessibility
- **Minimum Touch Target:** 44x44 points (iOS), 48x48dp (Android)
- **Color Contrast:** WCAG AA compliant (4.5:1 for body text)
- **Screen Reader:** All interactive elements have accessible labels
- **Dynamic Type:** Support system font scaling
- **Dark Mode:** Full support with appropriate contrast adjustments