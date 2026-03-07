import { useEffect } from "react";
import Rhinontech from "@saleszium/botsdk-test";

export default function Chatbot() {
  useEffect(() => {
    Rhinontech({
      app_id: "BFOQJV",
    });
  }, []);

  return null;
}
