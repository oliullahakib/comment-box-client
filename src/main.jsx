import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './components/Home.jsx'
import Comments from './components/Comments.jsx'
 import { ToastContainer } from 'react-toastify';

const router = createBrowserRouter([
  {
    path:"/",
    Component:Home,
  },
  {
    path:"/comments",
    Component:Comments,
    loader:()=>fetch("http://localhost:3000/comments"),
    hydrateFallbackElement:<p>Loading...</p>
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
     <ToastContainer />
  </StrictMode>,
)
