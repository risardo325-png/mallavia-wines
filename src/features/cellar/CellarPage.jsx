import { useParams } from "react-router-dom";
import { getWineryById } from "../../services/wineryService.js";
import { getWinesByWinery } from "../../services/wineService.js";
import { getCellarScene } from "../../services/sceneService.js";
import { useAsync } from "../../hooks/useAsync.js";
import TransitionLink from "../../components/ui/TransitionLink.jsx";
import CellarScene from "./CellarScene.jsx";
import { useRouteA11y } from "../../hooks/useRouteA11y.js";

export default function CellarPage() {
  const { wineryId } = useParams();
  const { data, loading } = useAsync(
    async () => ({
      winery: await getWineryById(wineryId),
      wines: await getWinesByWinery(wineryId),
      scene: await getCellarScene(wineryId),
    }),
    [wineryId],
  );
  const title = data?.winery?.name ?? "Cava no disponible";
  useRouteA11y(`${title} — Mallaviá Wines`, !loading);

  if (loading)
    return (
      <main id="main-content" tabIndex={-1} className="wall" aria-busy="true" />
    );

  if (!data.winery?.available || !data.scene) {
    return (
      <main id="main-content" tabIndex={-1} className="wall">
        <div className="wall__side">
          <h1 tabIndex={-1} className="sr-only">
            Cava no disponible
          </h1>
          <p className="info__lede">Esta cava todavía no está disponible.</p>
          <TransitionLink to="/" className="wall__back">
            Volver al salón
          </TransitionLink>
        </div>
      </main>
    );
  }

  return (
    <CellarScene
      key={wineryId}
      winery={data.winery}
      wines={data.wines}
      scene={data.scene}
    />
  );
}
