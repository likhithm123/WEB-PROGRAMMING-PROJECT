# MediTrack: Comprehensive Project Architecture & Functional Guide

MediTrack is a smart hospital management suite designed for healthcare providers. This document provides a complete technical and functional breakdown of all modules, including Patient, Doctor, Admin, and Laboratory dashboards.

---

## 1. Core Architecture: `App.jsx`
The application uses a **centralized state management** approach in `App.jsx`, which acts as the "Single Source of Truth."

### **Key Master Functions:**
*   **`load/useEffect` (Auto-Save)**: Every state change (appointments, users, patients) is automatically persisted to `localStorage`. This ensures no data loss upon page refresh.
*   **`createAppointment`**: 
    *   Generates a unique ID (e.g., `APT-123`).
    *   Automatically assigns a **Queue Token** for the selected doctor.
    *   Initializes empty records for prescriptions, billing, and lab reports.
*   **`updateAppointment`**: The most used function. It allows doctors to add prescriptions, lab technicians to attach reports, and admins to update payment status.

---

## 2. Admin Module: `AdminDashboard.jsx`
The Control Center for the hospital administrator.

### **Main Functionalities:**
*   **Manage Doctors**: Add new physicians, assign their departments, and monitor their status (Available/Busy/On Break).
*   **Patient Registry**: A high-level view of all registered patients in the system.
*   **Direct Booking**: Admins can schedule visits for any patient, including walk-ins.
*   **Emergency Prioritization**: A critical feature where Admins can mark a case as an **Emergency**. This assigns **Token 0**, moving the patient to the absolute front of the physician's queue.
*   **Registry (All Appointments)**: A master list to track all scheduled and completed visits.
*   **Payments Dashboard**: Track unpaid dues across all appointments.
*   **Reset Tokens**: A global function to reset doctor queue numbers for a new day.

### **UI Details**:
*   Uses a **Stats Grid** to show summary data (Total Doctors, Total Patients).
*   Feature-rich **Modals** for adding/editing medical staff.

---

## 3. Doctor Module: `DoctorDashboard.jsx`
A clinical workspace tailored for physicians during consultations.

### **Main Functionalities:**
*   **Live Patient Queue**: Displays the "Currently Calling" patient. **Emergency cases (Token 0)** are highlighted with a red pulse and priority labels.
*   **Clinical Capture**: A modal where doctors input prescriptions and medications after a visit.
*   **Patient Registry & Audit**: 
    *   Allows doctors to search the entire hospital database.
    *   Includes a "Clinical History" feature to see previous visits, diagnoses, and **Lab Reports** for any patient.
*   **Mark Visited**: Automatically transitions an appointment from `Upcoming` to `Completed`.

### **UI Details**:
*   **Token Display**: High-contrast circles with oversized numbers for readability in a busy clinic.
*   **Queue Tables**: Shows upcoming patients to help the doctor manage their time.

---

## 4. Patient Module: `PatientDashboard.jsx`
A personalized portal for health tracking and scheduling.

### **Main Functionalities:**
*   **Intake Form (Booking)**: Patients select a department and a specific doctor to book a visit. It automatically checks doctor availability.
*   **Medical Records**: A chronological timeline of all completed visits. 
    *   View prescriptions.
    *   Open diagnostic lab reports using the **Report Viewer**.
*   **My Billing**: Integrated via `Billing.jsx` to show automated invoices for each visit.

### **UI Details**:
*   **Timeline View**: Past visits are displayed in a card-based vertical layout for intuitive scrolling through history.
*   **Action Buttons**: Includes self-service options like "Edit Appointment" or "Cancel Visit."

---

## 5. Laboratory Module: `LabDashboard.jsx`
The diagnostic center for attaching test results.

### **Main Functionalities:**
*   **Report Attacher**: Allows lab staff to select any patient visit and "attach" a report by entering a title.
*   **Report Preview**: Integrated with `ReportViewer.jsx` to simulate the final PDF result.
*   **Status Tracking**: Shows a "Pending" badge for visits that are missing reports.

### **Shared Component: `ReportViewer.jsx`**
*   **Functional Goal**: To provide a professional, printable diagnostic sheet without requiring slow external PDF downloads.
*   **UI Aesthetic**: Uses a white letterhead design with "MediTrack Labs" branding and a "VERIFIED" watermark.

---

## 6. Global Design & UI System: `index.css`
The application follows a clean, modern aesthetic with a focus on usability.

*   **Color System**:
    *   `--primary`: Branded blue for main actions.
    *   `--success`: Mint green for "Completed" or "Paid" states.
    *   `--danger`: Crimson for "Cancelled" or "Delete" actions.
*   **Layout**: Fixed sidebar navigation for fast switching between modules, with a responsive main content area.
*   **Toast System**: `Toast.jsx` provides instant feedback (e.g., "Record Added Successfully") without interrupting the user's flow.
*   **Modals**: Centered overlays with backdrop blur to maintain focus on the current task.

---

## 7. Data Flow Summary
1.  **Patient** books an appointment -> `createAppointment` triggered -> Token generated.
2.  **Doctor** sees patient -> `updateAppointment` (Prescription) -> Status to "Completed".
3.  **Lab** uploads report -> `updateAppointment` (Report) -> Report attached.
4.  **Admin** collects payment -> `updateAppointment` (BillStatus) -> Payment finalized.
