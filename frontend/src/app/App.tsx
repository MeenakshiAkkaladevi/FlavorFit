
import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { Home } from "./pages/Home";
import { router } from './routes';
import '../styles/fonts.css';

export default function App() {
  return <RouterProvider router={router} />;
}
