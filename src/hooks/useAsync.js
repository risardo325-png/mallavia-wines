import { useEffect, useState } from "react";

// Hook mínimo para consumir los services (que ya son async, listos para Firebase).
export function useAsync(fn, deps = []) {
  const [state, setState] = useState({
    loading: true,
    data: null,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    // Al cambiar la consulta, mostrar el estado de carga evita exponer datos de la ruta anterior.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState((s) => ({ ...s, loading: true }));
    fn()
      .then(
        (data) => !cancelled && setState({ loading: false, data, error: null }),
      )
      .catch(
        (error) =>
          !cancelled && setState({ loading: false, data: null, error }),
      );
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
