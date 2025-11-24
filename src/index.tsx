import { render } from "solid-js/web";
// @ts-ignore: allow side-effect css import
import "./index.css";
import App from "./App.tsx";

const root = document.getElementById("root");

render(() => <App />, root!);
