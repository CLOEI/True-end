import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import { getPlatform } from "./platform";
import type { PlatformKind } from "./platform";
import "./App.css";

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");
  const [platformKind, setPlatformKind] = useState<PlatformKind | null>(null);

  useEffect(() => {
    getPlatform().then((platform) => setPlatformKind(platform.kind));
  }, []);

  async function greet() {
    const platform = await getPlatform();
    setGreetMsg(await platform.greet(name));
  }

  return (
    <main className="container">
      <h1>
        Welcome to {platformKind === "tauri" ? "Tauri" : "PWA"} + React
      </h1>

      <div className="row">
        <a href="https://vite.dev" target="_blank">
          <img src="/vite.svg" className="logo vite" alt="Vite logo" />
        </a>
        <a href="https://tauri.app" target="_blank">
          <img src="/tauri.svg" className="logo tauri" alt="Tauri logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <p>Click on the Tauri, Vite, and React logos to learn more.</p>

      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          greet();
        }}
      >
        <input
          id="greet-input"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="Enter a name..."
        />
        <button type="submit">Greet</button>
      </form>
      <p>{greetMsg}</p>
    </main>
  );
}

export default App;
