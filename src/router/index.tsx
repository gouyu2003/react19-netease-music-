//配置路由
import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
const Discover = lazy(() => import("@/views/discover"));
const Recommend = lazy(() => import("@/views/discover/c-views/recommend"));
const Artist = lazy(() => import("@/views/discover/c-views/artist"));
const Songs = lazy(() => import("@/views/discover/c-views/songs"));
const Album = lazy(() => import("@/views/discover/c-views/album"));
const DjRadio = lazy(() => import("@/views/discover/c-views/djradio"));
const Ranking = lazy(() => import("@/views/discover/c-views/ranking"));
const Mine = lazy(() => import("@/views/mine"));
const Focus = lazy(() => import("@/views/focus"));
const Download = lazy(() => import("@/views/download"));

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Navigate to="/discover" />,
  },
  {
    path: "/discover",
    element: <Discover />,
    children: [
      {
        path: "/discover",
        element: <Navigate to="/discover/recommend" />,
      },
      {
        path: "/discover/recommend",
        element: <Recommend />,
      },
      {
        path: "/discover/artist",
        element: <Artist />,
      },
      {
        path: "/discover/songs",
        element: <Songs />,
      },
      {
        path: "/discover/album",
        element: <Album />,
      },
      {
        path: "/discover/djradio",
        element: <DjRadio />,
      },
      {
        path: "/discover/ranking",
        element: <Ranking />,
      },
    ],
  },
  {
    path: "/mine",
    element: <Mine />,
  },
  {
    path: "/focus",
    element: <Focus />,
  },
  {
    path: "/download",
    element: <Download />,
  },
];
export default routes;
