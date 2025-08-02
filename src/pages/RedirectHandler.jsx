import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { getFromStorage } from "../dataModel";
import { logEvent } from "../utils/logger";

export default function RedirectHandler() {
  const { code } = useParams();

  useEffect(() => {
    const data = getFromStorage(code);
    if (!data) {
      alert("Link not found");
      logEvent("404", { code });
      return;
    }

    const isExpired = new Date(data.expireAt) < new Date();
    if (isExpired) {
      alert("Link expired");
      logEvent("Link expired", { code });
      return;
    }

    logEvent("Redirect", { code, to: data.url });
    window.location.href = data.url;
  }, [code]);

  return null;
}
