import ollama

client = ollama.Client()

model = "llama3.1"
prompt = '''{
  "file_summaries": [
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/README.md",
      "summary": "Summary: The text appears to be a title or heading, \"agri-connect\", with no additional content or code provided for analysis or summarization."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/tailwind.config.js",
      "summary": "Summary: This code exports a default Tailwind CSS configuration, including content files and the Flowbite plugin, for styling a project with custom themes and layouts."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/vite.config.js",
      "summary": "Summary: Vite config imports React plugin and defines a default config with the React plugin enabled."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/README.md",
      "summary": "Summary: This template sets up React in Vite with HMR and ESLint rules, offering two official plugins: one using Babel and the other using SWC for Fast Refresh."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/package.json",
      "summary": "Summary: This code is a JSON package file, listing a project's name, version, scripts, and dependencies, including React, Firebase, and various UI libraries, for development and production."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/eslint.config.js",
      "summary": "Summary: The code exports an array of ESLint configuration objects, setting language options, plugins, and rules for JavaScript and React projects, including recommended rules and custom settings."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/postcss.config.js",
      "summary": "Summary: This code exports a default object with plugins for Tailwind CSS and Autoprefixer, both configured with empty objects."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/firebaseFunctions/fetchUser.js",
      "summary": "Summary: The `fetchFarmer` function retrieves a farmer's data from a Firestore database using their email ID, returning a `Farmer` object if found, or null if not."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/firebaseFunctions/firebaseConfig.js",
      "summary": "Summary: The code initializes a Firebase app with configuration and exports authentication and Firestore database instances."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/firebaseFunctions/cropFarmer.js",
      "summary": "Summary: Code defines `Crop` and `Farmer` classes with methods for adding, deleting, and updating crops and farmers in a Firestore database, along with functions for retrieving farmer and crop data."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/firebaseFunctions/firebaseTesting.js",
      "summary": "Summary: Code imports Farmer and Crop classes, and a fetchFarmer function. The main function creates a farmer, adds crops, and displays farmer information, but most functionality is currently commented out."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/main.jsx",
      "summary": "Summary: Code sets up a React app with React Router, rendering the App component within a BrowserRouter, all contained in an HTML element with the id \"root\"."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/App.jsx",
      "summary": "Summary: This React app uses Firebase for authentication and routing, rendering various pages like Home, Login, and Profile, with conditional rendering based on user authentication state."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/components/Navbar/Navbar.jsx",
      "summary": "Summary: This is a React navbar component with authentication, navigation, and dropdown menus, using Firebase for user management and React Router for navigation."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/components/Footer/Footer.jsx",
      "summary": "Summary: This code defines a React Footer component with three sections: main, quick links, and contact, using FontAwesome icons and React Router links."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/components/ScrollToTop/ScrollToTop.jsx",
      "summary": "Summary: This React component, ScrollToTop, uses useEffect to scroll to the top of the window when the pathname changes, utilizing react-router-dom's useLocation hook."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/Schemes/Schemes.jsx",
      "summary": "Summary: Code defines a React page displaying government schemes for farmers, with animating cards containing scheme details and a link to apply."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/Home/Home.jsx",
      "summary": "Summary: This React code defines several components for a farming website, including a homepage with animations, a features section, and a call-to-action section."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/Contact/Contact.jsx",
      "summary": "Summary: This React code creates a contact page with a form on the left and contact information on the right, using React hooks and FontAwesome icons for styling."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/Learn/Learn.jsx",
      "summary": "Summary: Code defines a React page displaying learning resources for agriculture, with animated cards containing course details and links to external resources."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/Prediction/Predictor.jsx",
      "summary": "Summary: The code is a React component for a crop price predictor, allowing users to select district, commodity, variety, and month to predict prices, with a form submission triggering a POST request to a backend API for price predictions."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/MarketPlace/BuyerMarket.jsx",
      "summary": "Summary: The code defines a React component, ModernMarketplace, which displays a list of crops with their details and images, allowing users to search, view, and purchase crops."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/MarketPlace/Modal.jsx",
      "summary": "Summary: React modal component with animated entrance and exit, form for adding or editing crop data, and cancel or submit buttons."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/MarketPlace/FarmerMarket.jsx",
      "summary": "Summary: This React code manages a farmer's crops, including fetching farmer details, adding, editing, and deleting crops, and displaying crop information in a table with predicted prices."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/About/About.jsx",
      "summary": "Summary: This React code defines an \"About\" page with two sections, Left and Right, containing information about a company called AgriConnect, its mission, team, and features, with interactive elements like buttons and popups."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/Profile/PublicFarmerProfile.jsx",
      "summary": "Summary: This React code fetches a farmer's profile and crop data from a Firebase database, displaying the farmer's info and a table of available crops."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/Profile/FarmerProfile.jsx",
      "summary": "Summary: This is a React component for a farmer's profile page, displaying their crops and allowing them to add, edit, or delete crops, as well as sign out or access account settings."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/Profile/BuyerProfile.jsx",
      "summary": "Summary: This code defines a React component for a buyer's profile page, including a dashboard, recent orders, and action buttons for account settings and sign out."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/CropHealth/CropHealth.jsx",
      "summary": "Summary: This React code creates a Crop Health application with image upload and chat functionality, utilizing Axios for backend API requests and React Markdown for text rendering."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/frontend/src/pages/Login/Login.jsx",
      "summary": "Summary: This React code creates a login and sign-up page using Firebase Authentication, with features like email/password authentication, category selection, and toast notifications."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/backend/index.js",
      "summary": "Summary: Express.js server using Google Generative AI for image analysis and text-based chat, with support for image upload and CORS."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/backend/package.json",
      "summary": "Summary: This is a JSON package file for a Node.js project, specifying dependencies, scripts, and metadata, including Express and Google Generative AI libraries."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/model-backend/server.js",
      "summary": "Summary: Node.js server using Express.js, spawning a Python process for predictions, handling API requests and errors, and providing default predictions on errors."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/model-backend/predict.py",
      "summary": "Summary: Code predicts minimum, maximum, and modal prices using pre-trained XGBoost models and label encoders, processing input data and handling exceptions with fallback values."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/model-backend/package.json",
      "summary": "Summary: Node.js project with Python ML integration, using Express and Cors, with development and start scripts, and dependencies managed by npm."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/flask-backend/run.py",
      "summary": "Summary: Creates a Flask app, then runs it on a specified port, defaulting to 3000 if not set in environment variables."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/flask-backend/app/models.py",
      "summary": "Summary: Code loads XGBoost models and label encoders from joblib files, handling potential exceptions and printing success or error messages."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/flask-backend/app/preprocess.py",
      "summary": "Summary: The code defines two functions: `validate_input` checks for required fields and `preprocess_input` maps and encodes input data for a model."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/flask-backend/app/__init__.py",
      "summary": "Summary: The code creates a Flask app instance, enables CORS, and registers API routes from the \"main\" blueprint in the \"app.routes\" module."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/flask-backend/app/routes.py",
      "summary": "Summary: The code defines a Flask route for prediction, validating and preprocessing input data, then using multiple models to make predictions, returning results as JSON."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/model/predict-test-data.py",
      "summary": "Summary: Code loads test dataset, encodes categorical columns, splits data, loads saved XGBoost models, makes predictions, and evaluates accuracy using MSE and R2 metrics."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/model/custom-parameters.py",
      "summary": "Summary: This is a Flask API that loads XGBoost models and label encoders, handles prediction and validation requests, and returns predicted prices and available categories."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/model/train-model.py",
      "summary": "Summary: Code loads a dataset, encodes categorical columns, splits data into training and testing sets, trains XGBoost models for three target variables, and saves the trained models and encoders."
    },
    {
      "file": "/var/folders/7y/t8pq59p95tz5019k9v36l7n00000gn/T/repo_clone_l39m_wur/model/process-data.py",
      "summary": "Summary: Code loads a CSV file, removes unnecessary columns, keeps specific ones, extracts the month from the \"date\" column, and saves the processed data to a new CSV file."
    }
  ],
  "project_summary": "Summary: The project is a React-based farming website, \"AgriConnect\", utilizing Firebase for authentication and database management. It features various pages, including Home, Schemes, Marketplace, Profile, and About, with functionalities like crop price prediction, market listings, and user profiles. The tech stack includes React, Firebase, Tailwind CSS, and Vite, with configurations for ESLint and PostCSS."
}
give me a readme.md for this this, neatly formatted and professional, give me readme.md code
'''

response = client.generate(model=model, prompt=prompt)

print("response:\n", response['response'])

# import time
# from ollama import Client

# client = Client()

# model = "llama3.1"

# # 🧠 Conversation memory store
# history = []

# print("🔵 Chat started. Type 'exit' to quit.\n")

# while True:
#     # User input
#     user_input = input("You: ")

#     if user_input.lower() == "exit":
#         print("Goodbye!")
#         break

#     # Add user message to history
#     history.append({"role": "user", "content": user_input})

#     # Build the full conversation for the model
#     messages = []
#     for msg in history:
#         messages.append(msg)

#     # Time the response
#     start = time.time()
#     response = client.chat(model=model, messages=messages)
#     end = time.time()

#     assistant_reply = response["message"]["content"]

#     # Save assistant reply in history
#     history.append({"role": "assistant", "content": assistant_reply})

#     print("\nAI:", assistant_reply)
#     print(f"\n⏱️ Time taken: {end - start:.2f} seconds\n")


