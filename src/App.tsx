import {  createBrowserRouter, Navigate, RouterProvider } from "react-router";

import { AuthProvider } from "@/context/AuthContext.tsx";
import { ThemeProvider } from "@/context/ThemeContext.tsx";
import { Toaster } from "@/presentation/components/ui/toaster";
import Budget from "@/presentation/pages/main/budget";
import BudgetDetail from "@/presentation/pages/main/budget/detail";
import BudgetExpense from "@/presentation/pages/main/budget/expense";
import BudgetIncome from "@/presentation/pages/main/budget/income";
import Dashboard from "@/presentation/pages/main/dashboard";
import Profile from "@/presentation/pages/main/profile";
import Transactions from "@/presentation/pages/main/transactions";
import Signin from "@/presentation/pages/onboarding/signin";
import { ProtectedRoutes } from "@/routes/protected/ProctectedRoutes.tsx";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Signin />,
  },
  {
    path: "/",
    // eslint-disable-next-line react/jsx-no-undef
    element: <ProtectedRoutes />,
    loader: () => null, // We'll handle auth check in the component
    children: [
      { index: true,
        element: <Dashboard /> },
      { path: "transactions",
        element: <Transactions /> },
      { path: "profile",
        element: <Profile /> },
      { path:"budget",
        element:<Budget/> },
      { path:"budget/:id",
        element:<BudgetDetail/> },
      { path:"budget/:id/income",
        element:<BudgetIncome/> },
      { path:"budget/:id/expense",
        element:<BudgetExpense/> }
    ],
  },
  { path: "*",
    element: <Navigate to="/" replace /> },
]);

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <AuthProvider>
        <RouterProvider router={router} />
        <Toaster />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
