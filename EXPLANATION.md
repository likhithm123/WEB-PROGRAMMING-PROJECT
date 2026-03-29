# MediTrack: Laboratory Reports & Lab Person Integration
This document explains the technical implementation and UI enhancements for the Laboratory module within the MediTrack system.

## 1. Role-Based Access: Lab Person
The system now supports a **Lab Person** role, which was integrated across the following files:

### **`Login.jsx`**
*   **Change**: Added `{ key: 'lab', label: 'Lab Person' }` to the `ROLES` constant array.
*   **Functionality**: This dynamically creates a new tab in the login switcher. When users select "Lab Person," the login logic filters for users with the `role: 'lab'`.

### **`App.jsx`**
*   **Change**: Linked the `LabDashboard` component to render whenever `currentUser.role === 'lab'`.
*   **Functionality**: This acts as the router, ensuring that when a Lab Person signs in, they are immediately directed to the "Laboratory Dispersal Hub."

---

## 2. The Core Component: `ReportViewer.jsx`
Created a new, standalone component that replaces raw file links with a premium **Diagnostic Report Experience**.

### **Main Functionality:**
*   **Dynamic Modal**: Takes `reportName` as a prop and renders a full-screen simulated PDF viewer.
*   **Simulated PDF Rendering**: Instead of loading an actual PDF file (which would require external files), it uses **Vanilla CSS and Semantic HTML** to recreate a believable medical report.
*   **Clinical Elements**:
    *   **MediTrack Labs Header**: Professional branding.
    *   **Patient Context**: Dynamically displays collection and reporting dates.
    *   **Results Table**: Pre-filled with standard parameters like Glucose and HBA1C.
    *   **Clinical Interpretation**: Highlights critical findings (e.g., Pre-diabetes) in orange for immediate attention.
    *   **Verification Seal**: A "VERIFIED" watermark for credibility.

---

## 3. UI Functionality Enhancements

### **Lab Dashboard (`LabDashboard.jsx`)**
*   **Upload Function**: Technicians select an appointment and provide a report title (e.g., `blood_test.pdf`).
*   **Instant Preview**: Added a "View" button next to "Update Report" so technicians can immediately verify the content they've uploaded using the `ReportViewer`.

### **Patient Dashboard (`PatientDashboard.jsx`)**
*   **Navigation**: Under the "Medical Records" sidebar item.
*   **Action**: Replaced the "Download PDF" `<a>` link with a React button:
    ```javascript
    <button onClick={() => setViewingReport(a.report)}>Clinical Review (PDF)</button>
    ```
*   **UX**: This prevents the browser from trying to navigate away or download a missing file, instead providing a sleek overlay within the app.

### **Doctor Dashboard (`DoctorDashboard.jsx`)**
*   **Workflow Integration**: Doctors often need to see lab results *while* consulting.
*   **Clinical Audit**: In "All Patients" -> "Audit History," reports are now listed within the history entries.
*   **Action**: Doctors can click "View Lab Report" to open the viewer without leaving the patient audit view.

---

## 4. Key Functions (The "Logic")

| Function | Location | Description |
| :--- | :--- | :--- |
| `updateAppointment` | `App.jsx` | The "Master" update function that attaches the report name (string) to the specific appointment object. |
| `handleUpload` | `LabDashboard.jsx` | Captures the form data and calls `updateAppointment` to persist the report link. |
| `setViewingReport` | Multiple | A state hook used across dashboards to control which report is currently being rendered in the `ReportViewer` modal. |

---

## 5. UI Customization
*   **Colors**: Used `badge-success` (green) for completed reports and `badge-warning` (amber) for pending ones to provide a clear visual status.
*   **Badges**: Integrated text transformations and font weights (e.g., `font-bold text-primary`) to make the report names pop in the table views.
