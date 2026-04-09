# Interactive Calendar with Notes

An interactive, responsive calendar component built using **Next.js + Tailwind CSS**, featuring date range selection, persistent notes, smooth animations, and skeleton loading states.

---

## Live Demo

https://x-calendar-zeta.vercel.app/

---
##  Features

### Calendar Functionality

* Select **single date or date range**
* Dynamic month navigation (prev/next)

### Notes System

* Add notes tied to selected dates or custom dates
* Persistent storage using **localStorage**
* Pagination for better UX
* Delete notes functionality

### UI / UX Enhancements

* Skeleton loading (initial load + month switching)
* Smooth animations (`animate-smooth`, `fadeIn`)
* Premium UI styling with Tailwind
* Tooltip interactions on calendar days

### Fully Responsive

* Optimized layout for:

  * Mobile devices
  * Tablets
  * Desktop screens
* Adaptive grid system

### Performance & Feedback

* Simulated loading states for better UX
* Instant visual feedback on interactions
* Optimized rendering using React hooks

---

## Key Technical Decisions

### 1. Component-Based Architecture

The project is divided into reusable components:

* `Calendar`
* `CalendarGrid`
* `CalendarHeader`
* `MiniCalendar`
* `NotesPanel`
* Skeleton components

This ensures scalability and maintainability.

---

### 2. State Management

* Used **React hooks (`useState`, `useEffect`)**
* Centralized state in `Calendar.tsx`
* Passed down via props for controlled updates

---

### 3. Skeleton Loading Strategy

* Initial load handled via `loading`
* Month transitions handled via `monthLoading`
* Provides seamless UX during:

  * First load
  * Navigation between months

---

### 4. Date Handling Logic

* Native JavaScript `Date` API used
* Custom logic for:

  * Range selection
  * Month calculations
  * Edge cases (start > end, resets)

---

### 5. Persistent Notes

* Stored in `localStorage`
* Automatically synced using `useEffect`
* Filtered based on current month

---

### 6. Responsive Design

* Tailwind breakpoints (`md`, `lg`)
* Grid-based layout
* Separate mobile header handling

---

## Tech Stack

* **Next.js (App Router)**
* **TypeScript**
* **Tailwind CSS**
* **Lucide Icons**

---

## Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/Aayush-0821/XCalendar
cd XCalendar
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

### 4. Open in browser

```
http://localhost:3000
```

---

## Screenshots (Optional but Recommended)

<img width="1919" height="912" alt="image" src="https://github.com/user-attachments/assets/0c7df04f-81fc-42c2-b762-d788a84eb6c1" />

<img width="351" height="802" alt="image" src="https://github.com/user-attachments/assets/ddfb858f-8fa6-4cbe-bd54-8837c35fd314" />


---

## Conclusion

This project focuses on delivering a **smooth, interactive, and user-friendly calendar experience** with attention to:

* UX details
* Performance
* Responsiveness
* Clean architecture

---

## Author

Ayush Vats
