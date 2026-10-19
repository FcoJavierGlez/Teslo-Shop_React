import { createBrowserRouter, Navigate } from "react-router";
import { HomePage } from "./shop/pages/home/HomePage";
import { ProductPage } from "./shop/pages/product/ProductPage";
import { Genderpage } from "./shop/pages/gender/Genderpage";
import { LoginPage } from "./auth/pages/login/LoginPage";
import { RegisterPage } from "./auth/pages/register/RegisterPage";
import { DahsboardPage } from "./admin/pages/dashboard/DahsboardPage";
import { AdminProductsPage } from "./admin/pages/products/AdminProductsPage";
import { AdminProductPage } from "./admin/pages/product/AdminProductPage";

import { ShopLayout } from "./shop/layouts/ShopLayout";
import { lazy } from "react";
import { AdminRoute, NotAuthenticatedRoute } from "./components/routes/ProtectedRoutes";

const AuthLayout = lazy( () => import('./auth/layouts/AuthLayout'));
const AdminLayout = lazy( () => import('./admin/layouts/AdminLayout'));

export const appRouter = createBrowserRouter([
    //Main routes
    {
        path: '/',
        element: <ShopLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: 'product/:idSlug',
                element: <ProductPage />
            },
            {
                path: 'gender/:gender',
                element: <Genderpage />
            },
        ]
    },

    //Auth routes
    {
        path: 'auth',
        element: (
            <NotAuthenticatedRoute>
                <AuthLayout />
            </NotAuthenticatedRoute>
        ),
        children: [
            {
                index: true,
                element: <Navigate to={'/auth/login'} />
            },
            {
                path: 'login',
                element: <LoginPage />
            },
            {
                path: 'register',
                element: <RegisterPage />
            },
        ]
    },

    //Admin routes
    {
        path: '/admin',
        element:  (
            <AdminRoute>
                <AdminLayout />
            </AdminRoute>
        ),
        children: [
            {
                index: true,
                element: <DahsboardPage />
            },
            {
                path: 'products',
                element: <AdminProductsPage />
            },
            {
                path: 'product/:id',
                element: <AdminProductPage />
            },
            {
                path: 'products/new',
                element: <AdminProductPage />
            },
        ]
    },

    {
        path: '*',
        element: <Navigate to='/' />
    }
])