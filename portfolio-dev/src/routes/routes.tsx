import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "../App";

// The PDF viewer (and its wasm engine) is heavy, so only load it on those routes.
const ProjectOneArch = lazy(
  () => import("../components/Architectures/ProjectOneArch"),
);
const ProjectTwoArch = lazy(
  () => import("../components/Architectures/ProjectTwoArch"),
);
const ProjectThreeArch = lazy(
  () => import("../components/Architectures/ProjectThreeArch"),
);
const ProjectOneDoc = lazy(
  () => import("../components/Architectures/ProjectOneDoc"),
);

const lazyPage = (el: React.ReactNode) => (
  <Suspense
    fallback={
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg" />
      </div>
    }
  >
    {el}
  </Suspense>
);

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/projectOneArch", element: lazyPage(<ProjectOneArch />) },
  { path: "/projectTwoArch", element: lazyPage(<ProjectTwoArch />) },
  { path: "/projectThreeArch", element: lazyPage(<ProjectThreeArch />) },
  { path: "/projectOneDoc", element: lazyPage(<ProjectOneDoc />) },
]);

export default router;
