// import { Routes, Route } from "react-router-dom";
// import Layout from "./components/Layout";
// import Home from "./pages/Home";
// import StatePage from "./pages/StatePage";
// import PlacesPage from "./pages/PlacesPage";
// import PlaceDetail from "./pages/PlaceDetail";
// import NotFound from "./pages/NotFound";
// import ProtectedRoute from "./components/ProtectedRoute";
// import AdminLayout from "./components/AdminLayout";
// import AdminLogin from "./pages/admin/AdminLogin";
// import AdminPlaces from "./pages/admin/AdminPlaces";
// import AdminPlaceForm from "./pages/admin/AdminPlaceForm";
// import AdminLocations from "./pages/admin/AdminLocations";

// export default function App() {
//   return (
//     <Routes>
//       <Route element={<Layout />}>
//         <Route path="/" element={<Home />} />
//         <Route path="/states/:stateSlug" element={<StatePage />} />
//         <Route path="/places" element={<PlacesPage />} />
//         <Route path="/place/:state/:city/:slug" element={<PlaceDetail />} />
//         <Route path="/admin/login" element={<AdminLogin />} />
//         <Route path="/admin" element={<ProtectedRoute />}>
//           <Route element={<AdminLayout />}>
//             <Route index element={<AdminPlaces />} />
//             <Route path="places/new" element={<AdminPlaceForm />} />
//             <Route path="places/:id/edit" element={<AdminPlaceForm />} />
//             <Route path="locations" element={<AdminLocations />} />
//           </Route>
//         </Route>
//         <Route path="*" element={<NotFound />} />
//       </Route>
//     </Routes>
//   );
// }

import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Layout from "./components/Layout";
import PageTransition from "./components/PageTransition";

import Home from "./pages/Home";
import StatePage from "./pages/StatePage";
import PlacesPage from "./pages/PlacesPage";
import PlaceDetail from "./pages/PlaceDetail";
import NotFound from "./pages/NotFound";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminPlaces from "./pages/admin/AdminPlaces";
import AdminPlaceForm from "./pages/admin/AdminPlaceForm";
import AdminLocations from "./pages/admin/AdminLocations";

export default function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />

          <Route
            path="/states/:stateSlug"
            element={
              <PageTransition>
                <StatePage />
              </PageTransition>
            }
          />

          <Route
            path="/places"
            element={
              <PageTransition>
                <PlacesPage />
              </PageTransition>
            }
          />

          <Route
            path="/place/:state/:city/:slug"
            element={
              <PageTransition>
                <PlaceDetail />
              </PageTransition>
            }
          />

          <Route path="/admin/login" element={<AdminLogin />} />

          <Route path="/admin" element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route index element={<AdminPlaces />} />
              <Route path="places/new" element={<AdminPlaceForm />} />
              <Route path="places/:id/edit" element={<AdminPlaceForm />} />
              <Route path="locations" element={<AdminLocations />} />
            </Route>
          </Route>

          <Route
            path="*"
            element={
              <PageTransition>
                <NotFound />
              </PageTransition>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
