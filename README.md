# MediTrack – Smart Medical Records Suite 🩺

**MediTrack** is a high-performance, logic-driven Hospital Management System built on React. It provides a unified portal for patients, doctors, administrators, and lab staff to manage medical life-cycles within a futuristic, glassmorphism-inspired UI.

---

## 🚀 Key Features

### 🏢 Administrator Portal
- **Financial Ledger**: Real-time revenue tracking and billing oversight.
- **Excel/CSV Export**: One-click download of the complete hospital registry for offline record-keeping.
- **Personnel Management**: Manage doctors across 7 specialized departments.
- **Global Reset**: Ability to clear doctor token counters for fresh shifts.

### 🩺 Physician Workspace
- **Live Patient Queue**: Sequential tracking of upcoming appointments with real-time tokens.
- **Clinical Documentation**: Integrated prescription capturing and lab report linking.
- **Interactive Registry**: Searchable history of all patient interactions.

### 👤 Patient Portal
- **Dashboard**: High-level health and payment overview with interactive stat cards.
- **Financial Tracking**: View individual dues, paid bills, and download invoices.
- **History**: Access to medical records and downloadable lab results.

### 💾 Performance & Persistence
- **Zero-DB Persistence**: Uses an advanced **LocalStorage Flow** to auto-save every transaction without a backend.
- **Session Tracking**: Automatic login persistence so you never lose your progress on refresh.

---

## 🎨 Visual Design Philosophy
The project follows a **Premium Aesthetic** inspired by modern web standards:
- **Glassmorphism**: Beautiful blurred overlays and transparent UI elements (`backdrop-filter: blur(16px)`).
- **3D Depth**: Interactive cards with high-depth shadows and smooth zoom-on-hover effects.
- **Branding**: Unique **Medi<span style="color:#ef4444">Track</span>** identity with red highlight accents.
- **Typography**: Sleek feel using the **Poppins** and **Outfit** font families.

---

## 🛠️ Technology Stack
- **Library**: [React.js](https://reactjs.org/) (functional components with Hooks)
- **Bundler**: [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS (Custom Variable tokens)
- **Data Format**: JSON-based mock structures with real-time state synchronization.
- **Assets**: Custom-designed medical hero and doctor profile images.

---

## 🕹️ Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (Node Package Manager)

### 2. Installation
```bash
# Install dependencies
npm install
```

### 3. Development Mode
```bash
# Start the Vite development server
npm run dev
```

---

## 🔐 Credentials (Demo Accounts)
| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` |
| **Doctor** | `doctor1` | `doctor123` |
| **Doctor** | `doctor2` | `doctor123` |
| **Patient** | `patient1` | `pass123` |

---

## 📁 Project Structure
- **/src/components**: Modulized UI components (Dashboards, Billing, Login, Sidebar).
- **/src/data**: Initial mock data and user records.
- **/public**: Premium assets and dummy PDF medical reports.
- **MediTrack_Presentation.md**: A detailed technical slide-deck for project submission.

---
*Created for the Web Programming Mini Project (4th Semester).*
"# WEB-PROGRAMMING-PROJECT" 
