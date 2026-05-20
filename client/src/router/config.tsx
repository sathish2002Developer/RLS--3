
import { RouteObject } from "react-router-dom";
import { lazy } from "react";
import RLFCPage from '../pages/business/rlfc/page';
import ModeproPage from '../pages/business/modepro/page';
import ExtrovisPage from '../pages/business/extrovis/page';
import ESGPage from '../pages/esg/page';
import InvestorPage from '../pages/investor/page';

const Home = lazy(() => import("../pages/home/page"));
const About = lazy(() => import("../pages/about/page"));
const NotFound = lazy(() => import("../pages/NotFound"));

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/business/rlfc",
    element: <RLFCPage />,
  },
  {
    path: "/business/modepro",
    element: <ModeproPage />,
  },
  {
    path: "/business/extrovis",
    element: <ExtrovisPage />,
  },
  {
    path: "/esg",
    element: <ESGPage />,
  },
  {
    path: "/investor",
    element: <InvestorPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
