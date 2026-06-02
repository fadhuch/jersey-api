# Frontend Development Guide for Perfume House API

## Overview
This document provides a comprehensive guide for building a frontend application that interacts with the Perfume House API. It covers the recommended tech stack, folder structure, authentication, API integration, UI/UX guidelines, and best practices to ensure a robust, scalable, and user-friendly frontend.

---

## 1. Tech Stack Recommendation
- **Framework:** React.js (with Vite or Create React App)
- **State Management:** Redux Toolkit or React Context API
- **Routing:** React Router v6+
- **HTTP Client:** Axios or Fetch API
- **Styling:** Tailwind CSS, Material-UI, or Styled Components
- **Form Handling:** React Hook Form or Formik
- **Authentication:** JWT-based (with HttpOnly cookies or localStorage)
- **Testing:** Jest, React Testing Library
- **Build & Deploy:** Vercel, Netlify, or traditional hosting

---

## 2. Folder Structure Example
```
frontend/
  src/
    api/           # API service functions
    assets/        # Images, fonts, etc.
    components/    # Reusable UI components
    features/      # Feature-based folders (e.g., products, cart, auth)
    hooks/         # Custom React hooks
    pages/         # Route-level components
    routes/        # Route definitions
    store/         # Redux or context setup
    styles/        # Global styles
    utils/         # Utility functions
    App.js
    main.js
  public/
  package.json
  ...
```

---

## 3. Core Features & Pages
- **Authentication:**
  - Login, Register, Google OAuth (if enabled)
  - Password reset/forgot
- **Product Catalog:**
  - Product listing, filtering, and search
  - Product details page
- **Cart:**
  - Add/remove/update products
  - Cart summary and checkout
- **Orders:**
  - Order history, order details
- **Wishlist:**
  - Add/remove products
- **User Profile:**
  - View and edit profile
  - Address management
- **Admin Panel (if applicable):**
  - Manage products, orders, users, ads, notifications
- **Notifications:**
  - Real-time or polling for user notifications
- **Payments:**
  - Stripe integration for checkout
- **Ads:**
  - Display promotional banners or ads

---

## 4. API Integration
- Use Axios or Fetch to interact with the backend endpoints (see API docs).
- Store the API base URL in an environment variable (e.g., `.env`).
- Handle authentication tokens (JWT) securely.
- Use interceptors for global error handling and token refresh.
- Example API service:

```js
// src/api/axios.js
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5001/api',
  withCredentials: true, // for cookies
});

// Add interceptors for auth, errors, etc.
export default api;
```

---

## 5. Authentication Flow
- On login/register, store JWT in HttpOnly cookie (preferred) or localStorage.
- Protect private routes using route guards (e.g., `<PrivateRoute />`).
- Use context or Redux to store user state.
- Implement logout by clearing tokens and user state.

---

## 6. UI/UX Guidelines
- Responsive design (mobile-first)
- Consistent color palette and typography
- Accessible components (ARIA, keyboard navigation)
- Loading and error states for all async actions
- Toast notifications for feedback (e.g., success, error)
- Skeleton loaders for data fetching
- Pagination or infinite scroll for large lists

---

## 7. Best Practices
- Use environment variables for config (API URL, keys)
- Modularize code by feature
- Reuse components and hooks
- Write unit and integration tests
- Use ESLint and Prettier for code quality
- Document components and API usage

---

## 8. Example .env
```
REACT_APP_API_URL=http://localhost:5001/api
```

---

## 9. Useful Resources
- [React Documentation](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [React Router](https://reactrouter.com/)
- [Axios](https://axios-http.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Material-UI](https://mui.com/)
- [Stripe React](https://stripe.com/docs/stripe-js/react)

---

## 10. Next Steps
1. Scaffold the frontend project using your chosen stack.
2. Set up routing and authentication.
3. Integrate with the Perfume House API endpoints.
4. Build out the UI components and pages as described.
5. Test thoroughly and deploy.

---

This guide should be provided to your coding agent to generate the frontend codebase efficiently and according to best practices.