# Clinical Care Platform

A professional, premium-grade offline-first healthcare companion built with React, Tailwind CSS, and TypeScript. The application is designed around a "clinical yet comforting" aesthetic, prioritizing crisp medical typography, calming soft blues, high-density dashboard layouts, and low-bandwidth optimizations for reliable access across all connection speeds.

Live Demo: https://clinical-care-platform.vercel.app/


## 🌟 Key Capabilities & Modules

1. **🔒 Secure Biometric EHR Vault**
   - **HIPAA/BMDC Directive Compliance**: Demands FaceID, TouchID, or security PIN verification to unlock private health data.
   - **Chronological Vitals Trend**: Live interactive charting (systolic/diastolic blood pressure, glucose, resting pulse) via Recharts.
   - **WebCrypto Local File Shredder**: Drag-and-drop mechanism for diagnostic attachments (PDF, JPEG, PNG) that are hashed and registered offline.

2. **🩺 Specialist Booking Engine**
   - Dynamic, filterable doctor directory with search options by name, specialty, or associated medical center.
   - Trust-affirming verification signals such as explicit **BMDC Medical Registration Badges**.
   - Offline reservations scheduler for patient name, contact, date selection, symptoms logs, and session confirmations.

3. **🩸 Emergency Blood donor Network**
   - Immediate matching engine that filters voluntary registered donors by blood group and division (Dhaka, Chittagong, etc.).
   - Interactive call dialer simulator to request urgent transfusions safely.
   - Voluntary self-registration form with strict Red Crescent regulatory compliance notices.

4. **📚 Bengali Academy of Health**
   - Physician-endorsed audio-visual lessons covering heart care, diabetes, and infant nutrition.
   - Translation switcher (English/Bengali summary modes) for low-literacy clinical accessibility.
   - Interactive Health Literacy IQ Quiz with custom explanations.

5. **💊 Generic Drug Directory**
   - Searchable index of chemical brand formulations in Bangladesh (antipyretics, antihistamines, gastrics, etc.).
   - Side effects, dosage formats, and local retail pricing values.
   - **Medication Reminders Alarm**: Setup recurring timing alerts and dosage tracking logs.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: React 18+ (Vite)
- **Styling**: Tailwind CSS with custom thematic design systems (`Inter`, `Outfit`, and `JetBrains Mono` typography pairings)
- **Animations**: `motion` for smooth layout transitions and biometric scan lines
- **Data Visualizations**: `recharts` for vitals analytics
- **Icons**: `lucide-react`
- **Security**: Local-first storage with cryptographic simulation interfaces

---

## 🚀 Getting Started

### Prerequisites

Ensure you have Node.js (v18+) and npm installed.

### Installation

1. Install all base dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Build for production compilation:
   ```bash
   npm run build
   ```

---

## 🔒 Security & Privacy Notice

To replicate absolute privacy under standard sandbox limits, the portal utilizes browser **Web Storage (localStorage)**. All medical diagnostic files, session schedules, and drug alarms are registered inside your private local session. No telemetry logs or remote databases are utilized unless explicitly configured, ensuring standard HIPAA privacy guidelines are respected.
