# V-Flow 🌸

V-Flow is a comprehensive web application dedicated to women's health, specifically designed as a PCOS-aware period cycle tracker and educational platform. 

## 🌟 Project Vision
V-Flow aims to empower women by providing tools to:
- **Log and track** period cycles seamlessly.
- **Learn about PCOS** (Polycystic Ovary Syndrome) with reliable knowledge.
- **Manage women's health** through guided care and awareness.

## 🚀 Current Progress (What's Built So Far)

The foundation of the frontend has been successfully set up using modern web technologies. The following features and UI components are currently implemented:

### 🛠 Tech Stack
- **Framework:** React 19 (via Vite)
- **Styling:** Tailwind CSS v4
- **Routing:** React Router DOM v7
- **Icons:** Lucide React
- **Linting:** ESLint

### 📱 Implemented UI / Components
- **Responsive Layout Architecture:**
  - `MainLayout`: A consistent wrapper for the application.
  - `Header`: A sticky, interactive navigation bar featuring a dynamic menu collapse/expand button ("Know More" / "x close") and a "Join Waiting List" primary button. When the menu opens, it freezes the background scroll.
- **Landing Page (`Home.jsx`):**
  - **`Hero` Section:** A visually striking introduction with beautifully stacked cards (`StackCard`) proudly displaying "Welcome To V-FLOW - Your PCOS aware cycle companion" and "Women's Best Friend" badges (`MiniButton`).
*About


## ⚙️ How to Run Locally

1. **Install Dependencies:**
   ```bash
   npm install
   ```
2. **Start the Development Server:**
   ```bash
   npm run dev
   ```
3. **Build for Production:**
   ```bash
   npm run build
   ```

## 🚧 What's Next?
- Implementation of the core period logging functionality.
- PCOS knowledge base routing and content pages.
- Backend integration (if applicable) for storing user cycles and profiles securely.
