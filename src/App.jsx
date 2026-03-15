import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from './Layout/MainLayout';
import Home from './pages/Home';
import Cycle from './pages/Cycle';
import Symptoms from './pages/Symptoms';
import History from './pages/History';
import Notes from './pages/Notes';
import Tips from './pages/Tips';
import Blog from './pages/Blog';
import ErrorPage from './components/ErrorPage';

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "/cycle", element: <Cycle /> },
      { path: "/symptoms", element: <Symptoms /> },
      { path: "/notes", element: <Notes /> },
      { path: "/tips", element: <Tips /> },
      { path: "/blog", element: <Blog /> },
      { path: "/history", element: <History /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
