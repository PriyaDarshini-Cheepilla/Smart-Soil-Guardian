# 🌾 Smart Soil Guardian – Offline Farming App

**Smart Soil Guardian** is an Android-based offline farming application designed to help rural farmers monitor and improve soil health without requiring continuous internet connectivity.  
It analyzes soil images, provides fertilizer and composting recommendations, tracks fertility progress, and supports Telugu-language voice guidance.

---

## 🚜 Features

- **📷 Soil Health Analysis (Offline):**  
  Capture soil images using the camera to detect type, moisture, fertility, and acidity using TensorFlow Lite (on-device AI).

- **🌱 Fertilizer & Compost Advisor:**  
  Provides customized chemical/organic fertilizer usage and composting guidance.

- **🌾 Erosion & Tree Suggestions:**  
  Detects slope and recommends cover crops, trees, or bunding techniques to prevent erosion.

- **🧠 Daily Soil Planner:**  
  Gives daily soil care tasks — irrigation, mulching, composting, etc.

- **💬 Telugu Voice Support:**  
  AI-generated Telugu text and speech output for recommendations.

- **☁️ Offline-first Design:**  
  Works fully offline; syncs to Firebase when internet is available.

- **📊 Organic Transition Tracker:**  
  Tracks progress from chemical-based to organic farming.

---

## ⚙️ Tech Stack

| Component | Technology |
|------------|-------------|
| **Platform** | Android Studio |
| **Language** | Java / Kotlin |
| **AI Framework** | TensorFlow Lite |
| **Database** | SQLite (Offline) + Firebase (Cloud Sync) |
| **Voice/NLP** | Coqui TTS / Google ML Kit |
| **Charts** | MPAndroidChart |
| **Version Control** | Git & GitHub |

---

## 🖥️ Software Requirements
- OS: Windows 10 / 11 or Ubuntu 22.04  
- IDE: Android Studio (latest version)  
- Build Tool: Gradle 8.0+  
- Database: SQLite / Firebase Realtime Database  
- ML Framework: TensorFlow Lite  
- Image Tools: OpenCV (optional for soil texture analysis)  

---

## 💻 Hardware Requirements
- Processor: Intel i5 / AMD Ryzen 5 or higher  
- RAM: 8 GB minimum (16 GB recommended)  
- Storage: 20 GB available space  
- Camera: 8 MP or higher  
- GPS-enabled Android smartphone (for testing)  
- Internet (optional for sync & updates)  

---

## 🧩 App Modules

1. **Soil Health Check** – AI analysis of soil image  
2. **Fertilizer Advisor** – Smart chemical & organic dosage tips  
3. **Erosion Prevention** – Suggests bunding or cover crops  
4. **Compost & Crop Residue** – Detects residue and composting steps  
5. **Daily Planner** – Guides daily soil maintenance  
6. **Weather Alerts** – Cached weather updates  
7. **Government Schemes Info** – Offline reference + contacts  
8. **Learning Chatbot** – Soil health awareness (Telugu interactive bot)

---

## 🧠 Workflow

1. User opens app → Chooses language (Telugu)  
2. Captures soil image → On-device AI analysis  
3. AI model outputs soil fertility and erosion risk  
4. App provides voice + text recommendations in Telugu  
5. Data saved locally → Syncs when online  

---

## 🧾 Example Use Case

**Input:** Farmer captures a photo of their farmland soil.  
**Output:**  
> “Your soil is moderately fertile. Apply compost and use drip irrigation. Avoid chemical fertilizers this week.”

---
