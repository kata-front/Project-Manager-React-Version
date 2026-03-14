import { createBrowserRouter, Outlet } from "react-router-dom";
import App from "./App";
import { Header } from "./components/UI/Header";
import { Home } from "./components/UI/main/home";
import { Footer } from "./components/UI/Footer";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <>
            <Header />
            <Outlet />
            <Footer />
        </>,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/projects",
                element: <App />
            },
            {
                path: "/tasks",
                element: <App />
            },
            {
                path: "/signup",
                element: <App />
            },
            {
                path: "/signin",
                element: <App />
            }
        ]
    }
])
