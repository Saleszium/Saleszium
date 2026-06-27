import { useEffect } from "react";
import Rhinontech from "@saleszium/botsdk";

export default function Chatbot() {
  useEffect(() => {
    Rhinontech({
      app_id: "DA18Y5",
    });
  }, []);

  return null;
}
