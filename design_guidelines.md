# Design Guidelines: Google Classroom Clone (Student Version)

## Design Approach

**Reference-Based: Google Classroom Interface**
This project requires visual fidelity to Google Classroom's student interface as shown in the provided screenshots. The design follows Material Design principles with Google's specific implementation patterns.

---

## Core Design Elements

### Typography
- **Primary Font**: Roboto (Google Fonts)
- **Hierarchy**:
  - Page Titles: Roboto Medium, 24px
  - Section Headers: Roboto Medium, 20px
  - Card Titles: Roboto Regular, 16px
  - Body Text: Roboto Regular, 14px
  - Captions/Meta: Roboto Regular, 12px

### Layout System
- **Spacing Units**: Tailwind units of 2, 4, 6, and 8 (p-2, p-4, m-6, gap-8)
- **Container**: max-w-7xl with px-4 padding
- **Grid**: 12-column system for main content area
- **Sidebar**: Fixed width 240px (w-60)

---

## Component Library

### Navigation Sidebar
- Full-height fixed sidebar with white background
- Menu items with icon + label layout (gap-3)
- Active state: Blue background (#1967D2) with white text
- Hover state: Light gray background (#F1F3F4)
- Icons: Material Icons (20px)

### Header/App Bar
- Height: 64px (h-16)
- White background with bottom shadow
- Contains: Logo, Page title, Search, Profile menu
- Search bar: Rounded full (rounded-full) with gray background

### Class Cards (Dashboard)
- Aspect ratio: 4:3
- Header section with colored banner (full width, h-24)
- Card title overlays banner (text-white, p-4)
- White body section with class details
- Rounded corners: rounded-lg
- Drop shadow: shadow-md

### Activity/Assignment Cards
- White background with border (border-gray-200)
- Rounded: rounded-lg
- Padding: p-4
- Status badges:
  - Completed/Graded: Green (#0F9D58) with white text
  - Pending: Orange (#F9AB00) with white text
  - Missing: Red (#D93025) with white text
- Grade display: Bold, right-aligned

### Tabs Navigation
- Horizontal tabs below class header
- Active tab: Blue bottom border (border-b-4 border-blue-600)
- Inactive tabs: Transparent with gray text
- Tab labels: Uppercase, letter-spacing wide

### Chat Interface
- WhatsApp-style message bubbles
- Professor messages: Left-aligned, gray background (#E8F0FE)
- Student messages: Right-aligned, blue background (#1967D2, text-white)
- Rounded bubbles: rounded-2xl with appropriate rounded-tl-none/rounded-tr-none
- Input bar: Fixed at bottom, white background, border-top

### Class Header Banner
- Full-width colored section (h-32 to h-40)
- Banner image or solid color gradient
- Class title overlay: text-white, text-2xl, p-6

---

## Color Palette (Google Classroom Colors)

**Primary Blue**: #1967D2
**Success Green**: #0F9D58
**Warning Orange**: #F9AB00
**Error Red**: #D93025
**Background**: #FFFFFF
**Surface Gray**: #F1F3F4
**Border**: #DADCE0
**Text Primary**: #202124
**Text Secondary**: #5F6368

---

## Page-Specific Layouts

### Dashboard (/)
- Sidebar navigation (left)
- Main content area with greeting header
- Grid of class cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-6)
- Recent activities section below

### Class Page (/class/:id)
- Class header banner with title
- Tabs: Mural (Stream), Atividades, Pessoas, Aulas (new tab)
- Content area with cards/posts in chronological order
- Floating action button for new posts (bottom-right)

### Activities Tab
- List view with activity cards
- Each card shows: Title, Due date, Status badge, Grade (if graded)
- Sort/filter options at top

### Aulas (Lessons) Tab - New Feature
- Clean list layout
- Each lesson card: Icon, Title, Description preview
- Click opens full lesson content in new view

### Chat Tab
- Message history (scrollable, flex-col-reverse)
- Fixed input bar at bottom
- Send button: Blue, rounded

---

## Interaction Patterns

- **Card Hover**: Subtle lift with shadow increase (hover:shadow-lg transition)
- **Button States**: Material ripple effect style
- **Navigation**: Instant page transitions (no complex animations)
- **Loading States**: Skeleton screens matching content layout

---

## Accessibility

- ARIA labels for all interactive elements
- Focus indicators: Blue outline (ring-2 ring-blue-600)
- Keyboard navigation support throughout
- Semantic HTML structure

---

## Images

**Class Banner Images**: Use placeholder images for class headers (1200x300px), showing educational/academic themes. Each class card has a colored banner (can be gradient or solid) at the top portion.

**No hero image required** - this is a web application interface, not a marketing site.