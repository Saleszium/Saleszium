import { useEffect } from "react";
import Rhinontech from "@saleszium/botsdk";

export default function Chatbot() {
  useEffect(() => {
    Rhinontech({
      app_id: "HCQ6XF",
    });
  }, []);

  return null;
}
