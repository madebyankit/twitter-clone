import { createBrowserRouter, Navigate } from "react-router-dom";
import ProfilePosts from "@/features/profile/ProfilePosts";
import ProfileUserList from "@/features/profile/ProfileUserList";
import { AppLayout } from "@/layouts/AppLayout";
import { AuthLayout } from "@/layouts/AuthLayout";
import ProfileLayout from "@/layouts/ProfileLayout";
import Explore from "@/pages/Explore";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Messages from "@/pages/Messages";
import Notifications from "@/pages/Notifications";
import Signup from "@/pages/Signup";
import { ProtectedRoute } from "@/routes/ProtectedRoute";

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      { path: "/signin", element: <Navigate to="/signup" replace /> },
    ],
  },
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: "explore", element: <Explore /> },
      { path: "notification", element: <Notifications /> },
      { path: "messages", element: <Messages /> },
      {
        path: "profile/:username",
        element: <ProfileLayout />,
        children: [
          { index: true, element: <ProfilePosts /> },
          { path: "followers", element: <ProfileUserList kind="followers" /> },
          { path: "following", element: <ProfileUserList kind="following" /> },
        ],
      },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
