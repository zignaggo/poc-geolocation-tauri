import { useSignals } from "@preact/signals-react/runtime";
import { position } from "./utils/geolocation";
import "./index.css";
import { Maps } from "./components/maps";

function App() {
  useSignals();

  return (
    <main className="py-10 h-dvh flex flex-col">
      <header className="flex items-center justify-between gap-2 w-full border-b border-neutral-200 p-4">
        <h1 className="text-neutral-900 text-2xl font-bold">POC Geolocation</h1>
      </header>

      {position.value?.coords && (
        <section className="p-4 gap-2 flex flex-1 flex-col overflow-auto">
          <Maps
            className="w-full flex-1 rounded-lg min-h-[500px]"
            position={{
              lat: position.value.coords.latitude,
              lng: position.value.coords.longitude,
            }}
          />

          <div className="flex flex-col gap-2">
            <h2 className="text-neutral-900 text-lg font-bold">Position</h2>
            <pre className="text-neutral-900 text-sm bg-neutral-100 p-2 rounded-lg">
              {JSON.stringify(position.value, null, 2)}
            </pre>
          </div>
        </section>
      )}

      {!position.value?.coords && (
        <section className="p-4 gap-2 flex flex-1 flex-col overflow-auto">
          <h2 className="text-neutral-900 text-lg font-bold">Trying to get the position...</h2>
        </section>
      )}
    </main>
  );
}

export default App;
