# Friends — Frontend

A full-featured social media web application built with **React**, **TypeScript**, **Vite**, and **React-Redux**. Users can create an account, customize their bio and profile picture, add and search friends, create/edit/delete posts, like and comment on posts, and upload and save photos to **Amazon S3** using `@aws-sdk/client-s3`.

**https://my-friends-react-app.netlify.app/** • **https://github.com/oscarrios26/friends.git**

---

## Screenshots

| Main Feed & Posts | User Profile & Bio | Friends & Search |
| :---: | :---: | :---: |
| <img width="250" alt="Friends Main Feed" src="PASTE_FEED_IMAGE_URL_HERE" /> | <img width="250" alt="User Profile Page" src="PASTE_PROFILE_IMAGE_URL_HERE" /> | <img width="250" alt="Friends List and Search" src="PASTE_FRIENDS_IMAGE_URL_HERE" /> |

---

## Key Features

* **Account Creation & JWT Authentication:** Register a new account and sign in securely using JSON Web Tokens with automatic token refresh (`baseQueryWithReauth`) and protected routes.
* **Profile Customization & Bio Management:** Edit personal bio details (location, relationship status, gender) and upload or update your profile picture.
* **Cloud Photo Storage (`@aws-sdk/client-s3`):** Upload, save, and manage profile pictures and personal photo galleries directly in **Amazon S3** using AWS SDK v3 (`S3Client`, `PutObjectCommand`, and `DeleteObjectCommand`).
* **Full Post CRUD:** Create new text and image posts, edit existing posts, and delete posts with instant UI updates.
* **Social Engagement (Likes & Comments):** Like/unlike posts and leave comments to interact with friends' content in real time.
* **Friends & User Discovery:** Search for registered users, view their profiles and photo galleries, and add or remove friends with automatic Redux cache invalidation.
* **Mobile-First Responsive Design:** Adaptive layouts built to work smoothly across mobile phones, tablets, and desktop screens.

---

## Tech Stack

* **Framework & Build Tool:** React.js, TypeScript, Vite
* **State Management & Caching:** React-Redux, Redux Toolkit, RTK Query
* **Cloud Storage:** AWS SDK for JavaScript v3 (`@aws-sdk/client-s3`)
* **Routing & Styling:** React Router, CSS3 / SCSS
* **Hosting & Deployment:** Netlify

---

## Project Structure

```text
├── src/
│   ├── app/           # Redux store configuration & RTK Query API slices
│   ├── components/    # Reusable UI components (PostForm, EditBio, ProtectedRoute, etc.)
│   ├── screens/       # Page views (Login, Signup, Home, Profile, Friends, Photos, SearchUsers)
│   ├── utils/         # AWS S3 client setup & helper functions
│   ├── App.tsx        # Client-side route definitions
│   └── main.tsx       # React & Redux Provider entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---




