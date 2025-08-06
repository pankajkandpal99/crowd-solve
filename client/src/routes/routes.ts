import React, { lazy } from "react";

const Home = lazy(() => import("../pages/Home"));
const NotFound = lazy(() => import("../pages/NotFound"));
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const PostProblme = lazy(() => import("../pages/PostProblome"));
const MyProblems = lazy(() => import("../pages/MyProblomes"));
const ProblemDetail = lazy(() => import("../pages/ProblomeDetail"));

interface RouteConfig {
  path: string;
  element: React.ComponentType;
  fullWidth?: boolean;
}

export const publicRoutes: RouteConfig[] = [
  { path: "/", element: Home, fullWidth: true }, // All problems list
];

export const authRoutes: RouteConfig[] = [
  { path: "/login", element: Login },
  { path: "/register", element: Register },
];

export const protectedRoutes: RouteConfig[] = [
  { path: "/post-problome", element: PostProblme }, // Problem create
  { path: "/my-problems", element: MyProblems }, // User's problems
  { path: "/problems/:id", element: ProblemDetail }, // Problem detail (Solutions + Comments)
];

export const notFoundRoute: RouteConfig = { path: "*", element: NotFound };
