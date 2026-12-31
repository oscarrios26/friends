# Friends

A full-stack social media web application built with **React**, **TypeScript**, **Vite**, **Redux-Toolkit** on the frontend, paired with an **Express.js**, **MongoDB**, and **JSON Web Token (JWT)** backend deployed on **Heroku**. It features real-time error tracking and performance monitoring with **Sentry** and automated testing and deployment powered by a **GitHub Actions CI/CD pipeline**. Users can create an account, customize their bio and profile picture, add and search friends, create/edit/delete posts, like and comment on posts, and save photos to **Amazon S3**.

**[Live Demo](https://my-friends-react-app.netlify.app/)** • **[GitHub Repository](https://github.com/oscarrios26/friends)**


---

## Screenshots

| Login & Sign Up | Main Feed & Posts | Post & Comments Forms |
| :---: | :---: | :---: |
| <img width="1284" height="2450" alt="IMG_3123" src="https://github.com/user-attachments/assets/19393449-9b14-409a-aaab-2070cc8abdcc" />
<br> <img width="642" height="1389" alt="IMG_3124" src="https://github.com/user-attachments/assets/a6605eea-5bf0-45eb-98bf-cc477e2baba1" />
 | <img width="642" height="1389" alt="IMG_3126" src="https://github.com/user-attachments/assets/8d72e188-3909-4a4a-bde6-1e5db00efd45" />
 <br> <img width="642" height="1389" alt="IMG_3127" src="https://github.com/user-attachments/assets/e2fc9922-6a0f-4e93-9015-0ba0ded86ac2" />

 | <img width="642" height="1389" alt="IMG_3128" src="https://github.com/user-attachments/assets/469d1d92-a800-43e8-9a5d-ce8c782cbb85" />
 <br>
 <img width="642" height="1389" alt="IMG_3129" src="https://github.com/user-attachments/assets/0d198875-44f6-47ee-98c2-496817fe7f3a" />

|

---




## Key Features

* **Account Creation & Full JWT Authentication:** Register a new account and sign in securely using JSON Web Tokens (access & refresh tokens) with automatic token refresh (`baseQueryWithReauth`) and protected routes.
* **Profile Customization & Bio Management:** Edit personal bio details (location, relationship status, gender) and upload or update your profile picture.
* **Cloud Photo Storage (`@aws-sdk/client-s3`):** Upload, save, and manage profile pictures and personal photo galleries directly in **Amazon S3** using AWS SDK v3 (`S3Client`, `PutObjectCommand`, and `DeleteObjectCommand`).
* **Full CRUD Operations:** Create new text and image posts, edit existing posts, and delete posts backed by **MongoDB** and **Express.js** REST APIs.
* **Social Engagement (Likes & Comments):** Like/unlike posts and leave comments to interact with friends' content in real time.
* **Friends & User Discovery:** Search for registered users, view their profiles and photo galleries, and add or remove friends with automatic Redux cache invalidation.
* **Error Tracking & Monitoring (Sentry):** Integrated **Sentry** SDK to capture unhandled runtime exceptions, API failures, and stack traces in real time for rapid debugging in production.
* **Automated CI/CD Pipeline:** Continuous integration and deployment via **GitHub Actions** automatically runs TypeScript checks and production builds on every push/pull request before deploying updates to **Netlify** and **Heroku**.
* **Mobile-First Responsive Design:** Adaptive layouts built to work smoothly across mobile phones, tablets, and desktop screens.

---

## Tech Stack

**Frontend**
* **Framework & Build Tool:** React.js, TypeScript, Vite
* **State Management & Caching:** React-Redux, Redux Toolkit, RTK Query
* **Cloud Storage:** AWS SDK for JavaScript v3 (`@aws-sdk/client-s3`)
* **Error Monitoring:** Sentry (`@sentry/react`)
* **Routing & Styling:** React Router, CSS3 / SCSS
* **Hosting:** Netlify

**Backend & Database**
* **Runtime & Framework:** Node.js, Express.js
* **Database & ODM:** MongoDB, Mongoose
* **Authentication:** JSON Web Tokens (JWT), bcrypt
* **Error Monitoring:** Sentry (`@sentry/node`)
* **Hosting:** Heroku

**DevOps & CI/CD**
* **Automation:** GitHub Actions (automated builds, type-checking, and continuous deployment)

---

## Project Structure

```text
├── .github/workflows/   # GitHub Actions CI/CD pipelines
├── client/              # React + TypeScript + Vite Frontend
│   ├── src/
│   │   ├── app/         # Redux store & RTK Query API slice
│   │   ├── components/  # Reusable UI components & CSS Modules
│   │   ├── screens/     # Page views (Home, Profile, Friends, Photos, SearchUsers, Auth)
│   │   └── config.ts    # AWS S3 & API configuration
│   └── netlify.toml
├── src/                 # Express.js + TypeScript + MongoDB Backend
│   ├── controllers/     # Post & user route handlers
│   ├── db/              # MongoDB connection
│   ├── models/          # Mongoose schemas (User, Post)
│   ├── routes/          # API routes & isLoggedIn JWT middleware
│   └── server.ts        # Express entry point
├── Procfile             # Heroku process file
└── package.json
```

---

