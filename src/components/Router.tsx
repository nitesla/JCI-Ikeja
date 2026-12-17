import { MemberProvider } from '@/integrations';
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom';
import { ScrollToTop } from '@/lib/scroll-to-top';
import ErrorPage from '@/integrations/errorHandlers/ErrorPage';

// Lazy load page components
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import BoardPage from './pages/BoardPage';
import GalleryPage from './pages/GalleryPage';
import EventsPage from './pages/EventsPage';
import PastPresidentsPage from './pages/PastPresidentsPage';
import SenatorsPage from './pages/SenatorsPage';
import NewsletterPage from './pages/NewsletterPage';
import JoinPage from './pages/JoinPage';
import DuesPage from './pages/DuesPage';
import AttendancePage from './pages/AttendancePage';
import MembersAttendancePage from './pages/MembersAttendancePage';
import GuestAttendancePage from './pages/GuestAttendancePage';

// Layout component that includes ScrollToTop
function Layout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "board",
        element: <BoardPage />,
      },
      {
        path: "gallery",
        element: <GalleryPage />,
      },
      {
        path: "events",
        element: <EventsPage />,
      },
      {
        path: "past-presidents",
        element: <PastPresidentsPage />,
      },
      {
        path: "senators",
        element: <SenatorsPage />,
      },
      {
        path: "newsletter",
        element: <NewsletterPage />,
      },
      {
        path: "join",
        element: <JoinPage />,
      },
      {
        path: "dues",
        element: <DuesPage />,
      },
      {
        path: "attendance",
        element: <AttendancePage />,
      },
      {
        path: "members-attendance",
        element: <MembersAttendancePage />,
      },
      {
        path: "guest-attendance",
        element: <GuestAttendancePage />,
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
], {
  basename: import.meta.env.BASE_NAME,
});

export default function AppRouter() {
  return (
    <MemberProvider>
      <RouterProvider router={router} />
    </MemberProvider>
  );
}
