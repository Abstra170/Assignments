import { useState } from "react";
import ItemTypePage from "./pages/ItemTypePage";
import ItemPage from "./pages/ItemPage";
import PurchasePage from "./pages/PurchasePage";

function App() {
  const [activePage, setActivePage] = useState("item-types");

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Item Manager</h1>
          <p>Django + React + MySQL purchase management system</p>
        </div>
      </header>

      <nav className="tabs">
        <button
          className={activePage === "item-types" ? "active" : ""}
          onClick={() => setActivePage("item-types")}
        >
          Item Types
        </button>

        <button
          className={activePage === "items" ? "active" : ""}
          onClick={() => setActivePage("items")}
        >
          Items
        </button>

        <button
          className={activePage === "purchases" ? "active" : ""}
          onClick={() => setActivePage("purchases")}
        >
          Purchases
        </button>
      </nav>

      <main className="page-container">
        {activePage === "item-types" && <ItemTypePage />}
        {activePage === "items" && <ItemPage />}
        {activePage === "purchases" && <PurchasePage />}
      </main>
    </div>
  );
}

export default App;