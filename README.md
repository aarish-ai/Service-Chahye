# Service Chahye - AI Service Orchestrator

Service Chahye is an agentic service booking platform built for Pakistan's informal economy. It utilizes Google Antigravity as the core orchestration engine. The platform provides an end-to-end service request processing system, incorporating natural language understanding, provider discovery, and automated booking simulation, with full multi-language support.

## 🏗️ Architecture

The system operates on a **Multi-Agent Architecture** orchestrated by a centralized workflow engine. We use a Node.js/Express backend paired with a Flutter mobile application.

The core of the logic is handled by a sequence of specialized AI agents:
1. **IntentAgent**: Understands the user's natural language request to extract service type, location, and time using the Gemini API.
2. **ProviderAgent**: Searches for nearby providers based on the extracted intent (leveraging Maps logic/mock data).
3. **MatchingAgent**: Evaluates and ranks the discovered providers using a multi-factor algorithm (distance, rating, experience).
4. **BookingAgent**: Handles the final selection and simulates the booking creation in the Firebase database.
5. **FollowUpAgent**: Automatically schedules reminders and follow-ups for the booked service.

## 🛠️ Approach

- **Agent-Oriented Programming**: Tasks are compartmentalized into isolated agents, each with a single responsibility. This makes the system highly scalable and easy to test.
- **Workflow Orchestration**: A central `workflowOrchestrator.js` manages the sequential and parallel execution of agents, ensuring smooth data flow from one step to the next.
- **Client-Server Model**: A responsive Flutter app interacts with the Node.js backend through a well-defined REST API.

## 📂 File Structure Tree

```text
Service Chahye
├── README.md
├── service-orchestrator-backend/          # Node.js backend
│   ├── .env
│   ├── package.json
│   ├── scripts/
│   │   └── initFirebase.js                # Initializes mock data in Firebase
│   └── src/
│       ├── agents/                        # Core AI agents
│       │   ├── intentAgent.js             # Extracts user intent
│       │   ├── providerAgent.js           # Finds providers
│       │   ├── matchingAgent.js           # Ranks providers
│       │   ├── bookingAgent.js            # Books service
│       │   └── followUpAgent.js           # Schedules follow-up
│       ├── config/                        # Service configurations
│       │   ├── firebase.js                # Firebase config
│       │   └── gemini.js                  # Gemini API config
│       ├── orchestrator/
│       │   └── workflowOrchestrator.js    # Manages agent workflow
│       ├── routes/
│       │   └── bookingRoutes.js           # Express routes
│       └── index.js                       # Backend entry point
│
└── service_orchestrator_app/              # Flutter mobile app
    ├── pubspec.yaml
    └── lib/
        ├── main.dart                      # App entry point
        ├── config/
        │   └── api_config.dart            # API endpoint configuration
        ├── screens/
        │   └── home_screen.dart           # Main user interface
        └── services/
            └── api_service.dart           # HTTP service to connect to backend
```

## 📄 File Details & Completion Status

All files listed below are currently **Complete** for the Hackathon Challenge 2 requirements.

### Backend (`service-orchestrator-backend`)
- `src/agents/intentAgent.js` **(Complete)**: Uses Gemini to parse text into structured intent (service, location, time).
- `src/agents/providerAgent.js` **(Complete)**: Fetches and filters relevant service providers from the database.
- `src/agents/matchingAgent.js` **(Complete)**: Implements the ranking algorithm to select the best provider.
- `src/agents/bookingAgent.js` **(Complete)**: Records the official booking in Firebase.
- `src/agents/followUpAgent.js` **(Complete)**: Schedules a post-service follow-up task.
- `src/orchestrator/workflowOrchestrator.js` **(Complete)**: The brain of the operation, executing the agents in the correct order.
- `src/routes/bookingRoutes.js` **(Complete)**: REST endpoint (`/api/bookings/request`) to trigger the orchestrator.
- `src/index.js` **(Complete)**: Configures Express, middleware, and starts the server.
- `scripts/initFirebase.js` **(Complete)**: Setup script to populate the Firebase database with initial mock providers (Plumbers, Electricians, etc.).
- `src/config/firebase.js` & `src/config/gemini.js` **(Complete)**: Setup instances for third-party services.

### Frontend (`service_orchestrator_app`)
- `lib/screens/home_screen.dart` **(Complete)**: UI to accept natural language input and display the multi-step orchestration results.
- `lib/services/api_service.dart` **(Complete)**: Handles network requests and error handling when talking to the Node.js backend.
- `lib/main.dart` **(Complete)**: Standard Flutter app initialization.
- `lib/config/api_config.dart` **(Complete)**: Environment variables for frontend.

## ✨ Functionality Implemented So Far

- [x] **End-to-End Agent Orchestration**: Fully functioning pipeline from user request to scheduled follow-up.
- [x] **Natural Language Processing**: Using Gemini AI to accurately extract intent from unstructured text.
- [x] **Provider Discovery & Matching**: Smart algorithms to find and rank the most suitable provider.
- [x] **Automated Booking Simulation**: Database integration (Firebase) for storing bookings.
- [x] **REST API**: Backend exposes the orchestrator via a clean HTTP endpoint.
- [x] **Mobile App UI**: Flutter frontend capable of triggering the backend workflow and visually presenting the agent traces.
- [x] **Agent Trace Logging**: All agent decisions are logged for transparency, debugging, and demo evaluation.

## 🚀 Setup Instructions

### Backend Setup
1. Open terminal and navigate to backend: `cd service-orchestrator-backend`
2. Install dependencies: `npm install`
3. Create a `.env` file with the following variables:
   - Firebase Service Account JSON details
   - `GEMINI_API_KEY`
4. Initialize the database: `node scripts/initFirebase.js`
5. Start the server: `npm start`
   *(Backend will run on `http://localhost:3000`)*

### Mobile App Setup
1. Open terminal and navigate to app: `cd service_orchestrator_app`
2. Install dependencies: `flutter pub get`
3. Update `lib/config/api_config.dart` to point to your local machine's IP address (e.g., `http://192.168.x.x:3000/api`).
4. Run the app: `flutter run`
