# ReHome – Frontend

## Overview

ReHome is a furniture exchange platform that allows users to buy, sell, and exchange pre-owned furniture. The platform encourages furniture reuse, helps reduce waste, and provides an affordable way for users to find furniture.

Users can create an account, browse available furniture, add their own furniture listings, save favorite items, and send exchange requests to other users. They can also manage their exchange requests and share reviews about their experiences.

## Live Application

The application has not been deployed yet.

- **Frontend:** [deployed frontend URL] (https://rehome-frontend.netlify.app/)
- **Backend API:**[deploy backend URL] (https://rehome-backend-c8ub.onrender.com)
- **Frontend Repository:** [ReHome Frontend](https://github.com/KawthaarAman/ReHome-Frontend-.git)
- **Backend Repository:** [ReHome Backend](https://github.com/KawthaarAman/ReHome-Backend-.git)

## Screenshots

### Home Page
![Home Page](./image10.png)
![Home Page](./image9.png)

### Sign Up and Sign In
![Sign Up](./image8.png)
![Sign In](./image7.png)

### Dashboard
![Dashboard](./image6.png)
![Dashboard](./image5.png)

### Furniture Pages
![Add Furniture](./image4.png)
![My Furniture](./image3.png)
![All Furniture](./image0.png)
![All Furniture](./image2.png)
![All Furniture](./image1.png)

### Favorites Page
![Favorites](./image11.png)

### Exchange Pages
![All Exchange requests](./image12.png)
![All Exchange requests](./image13.png)
![Exchange details ](./image14.png)
![Exchange details](./image15.png)

### Reviews Page
![Review](./image16.png)
![Review](./image.png)

## Technologies Used

- React
- Vite
- React Router
- Axios
- Leaflet
- React Leaflet
- CSS

## Features

- User registration and login
- Protected routes for authenticated users
- User dashboard with furniture and exchange information
- Browse available furniture listings
- Add new furniture listings
- Edit and manage personal furniture listings
- View furniture details
- Add and remove furniture from favorites
- Send furniture exchange requests with optional messages
- View and manage exchange requests
- Accept or reject exchange requests
- Mark accepted exchanges as completed
- View exchange request details
- Submit and manage user reviews
- Select furniture locations using an interactive map

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── Footer.jsx
│   ├── LocationPicker.jsx
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── auth/
│   │   ├── SigninPage.jsx
│   │   └── SignupPage.jsx
│   ├── exchange/
│   │   ├── ExchangeDetails.jsx
│   │   ├── ExchangeRequestForm.jsx
│   │   └── ExchangeRequests.jsx
│   ├── furniture/
│   │   ├── AddFurniture.jsx
│   │   ├── AllFurniture.jsx
│   │   ├── EditFurniture.jsx
│   │   ├── FurnitureDetails.jsx
│   │   └── MyFurniture.jsx
│   ├── Dashboard.jsx
│   ├── Favorites.jsx
│   ├── Homepage.jsx
│   └── Reviews.jsx
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── exchangeService.js
│   ├── favorites.js
│   └── furniture.js
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm

The ReHome backend API must be running before starting the frontend.

**Backend Repository:** [ReHome Backend](https://github.com/KawthaarAman/ReHome-Backend-.git)

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/KawthaarAman/ReHome-Frontend-.git
cd ReHome-Frontend-
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create a `.env` file in the root directory:

```env
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

Make sure the URL matches the port where your backend server is running.

### 4. Start the development server

```bash
npm run dev
```

Open the local development URL:

```text
http://localhost:5173
```

## Application Routes

| Route | Page | Access |
|---|---|---|
| `/` | Home Page | Public |
| `/sign-up` | Sign Up | Public |
| `/sign-in` | Sign In | Public |
| `/dashboard` | Dashboard | Authenticated |
| `/furniture` | All Furniture | Authenticated |
| `/furniture/add` | Add Furniture | Authenticated |
| `/furniture/my` | My Furniture | Authenticated |
| `/furniture/:id` | Furniture Details | Authenticated |
| `/furniture/:id/edit` | Edit Furniture | Authenticated |
| `/favorites` | Favorites | Authenticated |
| `/exchanges` | Exchange Requests | Authenticated |
| `/exchanges/:id` | Exchange Details | Authenticated |
| `/reviews` | Reviews | Public |

## User Stories

- As a user, I want to create an account and log in so I can access the ReHome platform.
- As a user, I want to browse available furniture so I can find items that interest me.
- As a user, I want to add new furniture listings so other users can view and request my items.
- As a user, I want to edit and manage my furniture listings so I can keep my information up to date.
- As a user, I want to view furniture details so I can learn more about an item before requesting an exchange.
- As a user, I want to add furniture to my favorites so I can easily find it later.
- As a user, I want to send exchange requests with an optional message so I can offer my furniture to other users.
- As a user, I want to view and manage my exchange requests so I can keep track of their status.
- As a user, I want to accept or reject exchange requests for my furniture.
- As a user, I want to mark an accepted exchange as completed after receiving the furniture.
- As a user, I want to leave reviews so I can share my experience with other users.
- As a user, I want to view my dashboard so I can see an overview of furniture listings and exchanges.

## Future Enhancements

- **In-App Messaging:** Allow users to communicate directly with each other through the platform.
- **Notifications:** Notify users when they receive new exchange requests or when their request status changes.
- **Advanced Search and Filters:** Allow users to filter furniture by category, condition, price, and location.
- **User Profiles:** Add detailed user profiles with profile pictures and additional information.
- **Map-Based Furniture Search:** Allow users to discover available furniture based on their location.

## Team Members

| Name | GitHub |
|---|---|
| Kawthar Aman | [GitHub](https://github.com/KawthaarAman) |
| Maryam Alsubaie | [GitHub](https://github.com/mariamalihassan99-source) |
| Tuqa Ahmed | [GitHub](https://github.com/Tuqahmed) |

## Credits

- [React](https://react.dev/) – Frontend library.
- [Vite](https://vite.dev/) – Development server and build tool.
- [React Router](https://reactrouter.com/) – Application routing.
- [Axios](https://axios-http.com/) – HTTP requests to the backend API.
- [Leaflet](https://leafletjs.com/) – Interactive maps.
- [React Leaflet](https://react-leaflet.js.org/) – React components for Leaflet maps.
- [Unsplash](https://unsplash.com/) – Furniture images used throughout the application.
- [ChatGPT](https://chatgpt.com/) – Assistance with UI styling, CSS improvements, and documentation.
