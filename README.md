# Campus Event Booking System

## Prerequisites
Before you begin, ensure you have the following installed:
- **Java 17+** (or Java 21)
- **Maven**
- **Node.js** (v18 or higher) and npm
- **MongoDB** running locally on the default port `27017`

---

## 1. Running the Backend (Spring Boot)

The backend is a Spring Boot application running on Java and uses MongoDB as its database.

1. Open a terminal.
2. Navigate to the root directory of the project (where the `pom.xml` file is located).
3. Ensure your local MongoDB server is running.
4. Execute the following Maven command to start the backend:
   ```bash
   mvn spring-boot:run
   ```
   *Alternatively, if you are using the Maven wrapper, you can run `./mvnw spring-boot:run`.*

**Note:** The backend API server will start on port `8081` (as defined in `application.properties`).

---

## 2. Running the Frontend (Vue 3 + Vite)

The frontend is a Vue.js 3 application built with Vite and Pinia.

1. Open a new terminal.
2. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
3. Install the required Node dependencies:
   ```bash
   npm install
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```

**Note:** The frontend application will start and be accessible at `http://localhost:5173/`. Open this URL in your browser to interact with the application.

---

## Features

- **User Authentication**: Secure login and registration with JWT.
- **Event Discovery**: Browse upcoming campus events with details on capacity, date, and location.
- **Event Booking**: Register for events seamlessly.
- **My Bookings**: View a personalized dashboard of all events you have registered for.
- **Event Creation**: Add new events to the system (with capacity limits).

---

## Application Screenshots

### Login Page
![Login Page](./screenshots/login.png)

### Homepage Dashboard
![Homepage Dashboard](./screenshots/homepage.png)

### Create Event Form
![Create Event](./screenshots/create-event.png)

### My Bookings
![My Bookings](./screenshots/my-bookings.png)

---

## Database Schema (Relational Diagram)

Even though MongoDB is a NoSQL document database, the application has implicit relationships between its collections. Below is the Entity-Relationship diagram representing how the data models are connected.

```mermaid
erDiagram
    USER ||--o{ REGISTRATION : makes
    EVENT ||--o{ REGISTRATION : receives
    
    USER {
        string id PK
        string name
        string studentId
        string email
        string password
    }
    
    EVENT {
        string id PK
        string title
        string description
        datetime date
        string location
        int capacity
    }
    
    REGISTRATION {
        string id PK
        string eventId FK "Refers to Event.id"
        string studentName
        string studentId FK "Refers to User.studentId"
        datetime registrationDate
    }
```
