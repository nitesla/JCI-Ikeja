import { MemberProvider } from '@/integrations';
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom';
import { ScrollToTop } from '@/lib/scroll-to-top';
import ErrorPage from '@/integrations/errorHandlers/ErrorPage';
import HomePage from '@/components/pages/HomePage';
import AboutPage from '@/components/pages/AboutPage';
import BoardPage from '@/components/pages/BoardPage';
import GalleryPage from '@/components/pages/GalleryPage';
import EventsPage from '@/components/pages/EventsPage';
import PastPresidentsPage from '@/components/pages/PastPresidentsPage';
import SenatorsPage from '@/components/pages/SenatorsPage';
import NewsletterPage from '@/components/pages/NewsletterPage';
import JoinPage from '@/components/pages/JoinPage';
import DuesPage from '@/components/pages/DuesPage';
import AttendancePage from '@/components/pages/AttendancePage';
import MembersAttendancePage from '@/components/pages/MembersAttendancePage';
import GuestAttendancePage from '@/components/pages/GuestAttendancePage';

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
