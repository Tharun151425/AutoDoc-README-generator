# Agri Connect

Agri Connect is a full-stack platform designed to empower farmers, buyers, and agricultural stakeholders through AI-driven crop price prediction, a modern marketplace, and educational resources. The project integrates a React + Vite frontend, a Node.js/Express backend, a Flask-based ML API, and a Python model backend for robust, scalable, and user-friendly agricultural solutions.

---

## 🌱 Features

- **AI Crop Price Prediction:**
  - Predicts minimum, maximum, and modal prices for crops using XGBoost models trained on Karnataka crop price data.
  - Input fields: district, commodity, variety, and month.
- **Modern Marketplace:**
  - Farmers can list crops for sale; buyers can browse, search, and purchase directly.
  - Real-time crop listings, profile management, and secure authentication.
- **Crop Health Assistant:**
  - Upload crop images and chat with an AI assistant for disease diagnosis and farming advice (powered by Google Gemini API).
- **Learning Resources:**
  - Curated guides, video courses, and interactive content for sustainable farming and crop management.
- **Government Schemes:**
  - Information on Indian agricultural schemes, eligibility, and benefits.
- **User Profiles:**
  - Separate dashboards for farmers and buyers, with crop management and purchase history.
- **Firebase Integration:**
  - Authentication, Firestore database for user and crop data, and secure cloud functions.

---

## 🏗️ Project Structure

```
backend/           # Node.js/Express API (Gemini AI integration)
flask-backend/     # Flask API for ML price prediction
frontend/          # React + Vite frontend (marketplace, UI, Firebase)
model-backend/     # Node.js API with Python ML integration
model/             # Python scripts, data, and trained models
```

---

## 🚀 Quick Start

### 1. Clone the Repository
```sh
git clone <repo-url>
cd agri-connect
```

### 2. Install Dependencies
- **Backend:**
  ```sh
  cd backend
  npm install
  ```
- **Flask Backend:**
  ```sh
  cd flask-backend
  pip install -r requirements.txt
  ```
- **Frontend:**
  ```sh
  cd frontend
  npm install
  ```
- **Model Backend:**
  ```sh
  cd model-backend
  npm install
  pip install -r model/requirements.txt
  ```

### 3. Environment Variables
- Set up `.env` files for API keys (Google Gemini, Firebase, etc.) in respective folders.

### 4. Run the Project
- **Backend:**
  ```sh
  npm start
  ```
- **Flask Backend:**
  ```sh
  python run.py
  ```
- **Frontend:**
  ```sh
  npm run dev
  ```
- **Model Backend:**
  ```sh
  npm start
  ```

---

## 🧩 API Endpoints

- **/predict** (Flask): Predict crop prices (POST)
- **/api/analyze-image** (Backend): Crop health image analysis (POST)
- **/api/chat** (Backend): AI chat for farming queries (POST)
- **/marketplace** (Frontend): Crop listing and search

---

## 📸 Screenshots

![Marketplace](frontend/src/assets/plant.jpg)
![Landing Page](frontend/src/assets/plantbg.jpg)

---

## 👥 Contributors
- VishalBhat07
- SRNI-2005
- Vishal Bhat

---

## 📚 Learn More
- [React + Vite](https://vitejs.dev/)
- [Flask](https://flask.palletsprojects.com/)
- [XGBoost](https://xgboost.readthedocs.io/)
- [Firebase](https://firebase.google.com/)

---

## 📝 License
*No license file found. Please add a license for open source compliance.*

---

## 💡 Acknowledgements
- Karnataka crop price data
- Google Gemini API
- Open source libraries and the farming community

---

## ⚠️ Known Issues
- No automated tests included yet
- Ensure all environment variables are set for full functionality

---

## 📞 Contact
For questions or contributions, please open an issue or contact the contributors via GitHub.
