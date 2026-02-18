import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { QuemSomos } from "./pages/QuemSomos";
import { Programas } from "./pages/Programas";
import { ProgramaATS } from "./pages/programas/ProgramaATS";
import { ProgramaPROEB } from "./pages/programas/ProgramaPROEB";
import { ProgramaCidadeSegura } from "./pages/programas/ProgramaCidadeSegura";
import { Cursos } from "./pages/Cursos";
import { Palestras } from "./pages/Palestras";
import { EducadoresInspirados } from "./pages/palestras/EducadoresInspirados";
import { CompetenciasEssenciais } from "./pages/palestras/CompetenciasEssenciais";
import { MelhoresPraticas } from "./pages/palestras/MelhoresPraticas";
import { ExcelenciaAtendimento } from "./pages/palestras/ExcelenciaAtendimento";
import { PlanoMunicipal } from "./pages/palestras/PlanoMunicipal";
import { ComunicacaoNaoViolenta } from "./pages/palestras/ComunicacaoNaoViolenta";
import { Workshops } from "./pages/Workshops";
import { Contato } from "./pages/Contato";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "programas", Component: Programas },
      { path: "programas/ats", Component: ProgramaATS },
      { path: "programas/proeb", Component: ProgramaPROEB },
      { path: "programas/cidade-mais-segura", Component: ProgramaCidadeSegura },
      { path: "cursos", Component: Cursos },
      { path: "palestras", Component: Palestras },
      { path: "palestras/educadores-inspirados", Component: EducadoresInspirados },
      { path: "palestras/competencias-essenciais", Component: CompetenciasEssenciais },
      { path: "palestras/melhores-praticas", Component: MelhoresPraticas },
      { path: "palestras/excelencia-atendimento", Component: ExcelenciaAtendimento },
      { path: "palestras/plano-municipal", Component: PlanoMunicipal },
      { path: "palestras/comunicacao-nao-violenta", Component: ComunicacaoNaoViolenta },
      { path: "workshops", Component: Workshops },
      { path: "quem-somos", Component: QuemSomos },
      { path: "contato", Component: Contato },
    ],
  },
]);