import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/Home";
import { SearchResultsPage } from "./pages/SearchResults";
import { SailingDetailPage } from "./pages/SailingDetail";
import { ReservePage } from "./pages/Reserve";
import { FlagshipPage } from "./pages/Flagship";
import { AboutPage } from "./pages/About";
import { ContactPage } from "./pages/Contact";
import { FeeDisclosuresPage, PrivacyPage, TermsPage } from "./pages/Legal";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/search", element: <SearchResultsPage /> },
      { path: "/sailing/:id", element: <SailingDetailPage /> },
      { path: "/reserve/:id", element: <ReservePage /> },
      { path: "/flagship", element: <FlagshipPage /> },
      { path: "/houston-party-cruise-2027", element: <FlagshipPage /> },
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
