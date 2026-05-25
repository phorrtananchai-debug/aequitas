import { createBrowserRouter } from 'react-router-dom'
import MarketingLayout from '../layouts/MarketingLayout.jsx'
import BeginnerModePage from '../pages/BeginnerModePage.jsx'
import HomePage from '../pages/HomePage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MarketingLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'beginner',
        element: <BeginnerModePage />,
      },
    ],
  },
])
