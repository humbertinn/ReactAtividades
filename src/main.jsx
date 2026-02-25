import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import FormCadastro from "./Components/FormCadastro.jsx";
import Quantidade from "./Components/Quantidade.jsx";
import FormPreferencias from "./Components/FormPreferencias.jsx";
import FormConfiguracoes from "./Components/Formconfiguracoes.jsx";
import CadastrodeProdutos from "./Components/CadastrosProdutos.jsx";
import ExemploUseState from "./Components/ExemploUseState.jsx";
import ExemploEffect from "./Components/ExemploEffect.jsx";
import ContadorEstoque from "./Components/ContadorEstoque.jsx";
import CronometroSimples from "./Components/CronometroSimples.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FormCadastro />
    <Quantidade />
    <FormPreferencias />
    <FormConfiguracoes />
    <CadastrodeProdutos />
    <ExemploUseState />
    <ExemploEffect />
    <ContadorEstoque />
    <CronometroSimples />
  </StrictMode>,
);
