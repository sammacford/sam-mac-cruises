import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/Home";
import {
  CruiseLinesIndexPage,
  DestinationGuidePage,
  DestinationsIndexPage,
  ExperienceGuidePage,
  ExperiencesIndexPage,
  LineGuidePage,
} from "./pages/Guides";
import { GroupCruisesPage } from "./pages/GroupCruises";
import { ReservePage } from "./pages/Reserve";
import { AboutPage } from "./pages/About";
import { ContactPage } from "./pages/Contact";
import { FeeDisclosuresPage, PrivacyPage, TermsPage } from "./pages/Legal";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/cruise-lines", element: <CruiseLinesIndexPage /> },
      { path: "/cruise-lines/:slug", element: <LineGuidePage /> },
      { path: "/destinations", element: <DestinationsIndexPage /> },
      { path: "/destinations/:slug", element: <DestinationGuidePage /> },
      { path: "/experiences", element: <ExperiencesIndexPage /> },
      { path: "/experiences/:slug", element: <ExperienceGuidePage /> },
      { path: "/group-cruises", element: <GroupCruisesPage /> },
      /* The hosted sailing's former in-site product routes now render
         the Group Cruises page — its details and booking live at
         SMECruise.com. */
      { path: "/flagship", element: <GroupCruisesPage /> },
      { path: "/houston-party-cruise-2027", element: <GroupCruisesPage /> },
      { path: "/reserve", element: <ReservePage /> },
      { path: "/reserve/:id", element: <ReservePage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "/terms", element: <TermsPage /> },
      { path: "/privacy", element: <PrivacyPage /> },
      { path: "/fees", element: <FeeDisclosuresPage /> },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}
