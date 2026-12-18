import { useCallback, useEffect, useState } from "react";
import api, { errMsg } from "./api";

export function useApi(url, params) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const key = JSON.stringify(params || {});
  const reload = useCallback(() => {
    if (!url) return;
    api.get(url, { params }).then((r) => { setData(r.data); setError(""); }).catch((e) => setError(errMsg(e)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, key]);
  useEffect(() => { reload(); }, [reload]);
  return { data, error, reload };
}
