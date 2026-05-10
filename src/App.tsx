import { useRoutes } from "react-router-dom";
import { Suspense, useEffect } from "react";
import routes from "./router";
import { shallowEqual } from "react-redux";
import { useAppDispatch, useAppSelector } from "./store";
import { changeMessageAction } from "./store/modules/counter";
import AppHeader from "./components/app-header";
import AppFooter from "./components/app-footer";
import AppPlayerBar from "./views/player/app-player-bar";
import { fetchCurrentSongAction } from "./views/player/store/player";

function App() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchCurrentSongAction(3316871644));
  }, []);

  return (
    <div className="App">
      <AppHeader />
      <Suspense fallback="loading...">
        <div className="main">{useRoutes(routes)}</div>
      </Suspense>
      <AppFooter />
      {/* 播放器工具栏 */}
      <AppPlayerBar />
    </div>
  );
}

export default App;
