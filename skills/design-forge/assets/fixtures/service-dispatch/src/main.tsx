import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { DispatchDesk } from "./app/DispatchDesk.tsx";
import { makeStore } from "./state/store.ts";
import "./styles.css";

const host = document.getElementById("root");
if (!host) throw new Error("Missing dispatch root");
createRoot(host).render(<Provider store={makeStore()}><DispatchDesk /></Provider>);
