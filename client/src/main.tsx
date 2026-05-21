import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import App from "./App";
import { AuthLayout } from "./pages/auth/AuthLayout";
import SignInForm from "./pages/auth/signin/SignInForm";
import SignUpForm from "./pages/auth/signup/SignUpForm";
import ProtectedLayout from "./pages/ProtectedLayout";
import Home from "./pages/Home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "signin",
        element: <SignInForm />
      },
      {
        path: "signup",
        element: <SignUpForm />
      },
    ]
  },
  {
    path: "/home",
    element: <ProtectedLayout />,
    children: [
      {
        path: '',
        element: <Home />
      }
    ]
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);