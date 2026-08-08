import { useState } from "react";
import Campaign from "./pages/Campaign";

function App() {
  const [tela, setTela] = useState("inicio");

  if (tela === "campanha") {
    return (
      <Campaign
        Voltar={() => setTela("inicio")}
      />
    );
  }

  return (
    <div className="app">

      <h1>INFINITY MASTER AI</h1>

      <p>
        Um RPG onde ninguém precisa ser o Mestre.
      </p>

      <div className="menu">

        <button onClick={() => setTela("campanha")}>
          Nova Campanha
        </button>

        <button>
          Entrar em Campanha
        </button>

        <button>
          Configurações
        </button>

        <button>
          Sair
        </button>

      </div>

    </div>
  );
}

export default App;