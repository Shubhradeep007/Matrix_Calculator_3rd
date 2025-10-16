import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";

const DynamicLoading = lazy(() => import("../components/DynamicLoading"));
const ErrorBoundary = lazy(() => import("../components/ErrorBoundary"));
const MartixCalulatorApp = lazy(() => import("../pages/MartixCalulatorApp"));
const Dashboard = lazy(() => import("../layout/Dashboard"));
const NotFoundPage = lazy(() => import("../components/NotFoundPage"));

const routing = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<DynamicLoading />}>
        <Dashboard />
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: (
          <ErrorBoundary>
            <Suspense fallback={<DynamicLoading />}>
              <MartixCalulatorApp />
            </Suspense>
          </ErrorBoundary>
        ),
      },
    ],
  },
  {
    path: "*",
    element: (
      <Suspense fallback={<DynamicLoading />}>
        <NotFoundPage />
      </Suspense>
    ),
  },
]);

export default routing;
