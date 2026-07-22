"""The Jac programming language website - Entry Point.

Client-only marketing site. File-based routing lives in `pages/`; the page
shells and their sections live in `components/`. All styling is global CSS in
`assets/css/` (namespaced per source module, mirroring the original CSS
modules); imported once here so it is available to every route.
"""

cl import from "@jac/runtime" { Router, Routes, Route }
cl import from .components.HomePage { HomePage }
cl import from .components.AboutPage { AboutPage }
cl import from .components.GettingStartedPage { GettingStartedPage }
cl import from .components.BuiltWithPage { BuiltWithPage }
cl import from .components.PrivacyPage { PrivacyPage }

cl {
    cl import "./assets/css/globals.css";
    cl import "./assets/css/aboutus.css";
    cl import "./assets/css/abstractiontrend.css";
    cl import "./assets/css/abstractiontrendscroll.css";
    cl import "./assets/css/blocktower.css";
    cl import "./assets/css/builtwith.css";
    cl import "./assets/css/capabilitypanels.css";
    cl import "./assets/css/codecompare.css";
    cl import "./assets/css/compilefanout.css";
    cl import "./assets/css/credibilitystrip.css";
    cl import "./assets/css/evolutionbox.css";
    cl import "./assets/css/evolutioncards.css";
    cl import "./assets/css/gettingstarted.css";
    cl import "./assets/css/graphidea.css";
    cl import "./assets/css/herocode.css";
    cl import "./assets/css/home.css";
    cl import "./assets/css/installbox.css";
    cl import "./assets/css/installmethods.css";
    cl import "./assets/css/interopterminal.css";
    cl import "./assets/css/lineagebloom.css";
    cl import "./assets/css/manifestoaccordion.css";
    cl import "./assets/css/ospbox.css";
    cl import "./assets/css/privacy.css";
    cl import "./assets/css/proofgrid.css";
    cl import "./assets/css/sectionreveal.css";
    cl import "./assets/css/typewriter.css";
    cl import "./assets/css/usecases.css";
    cl import "./assets/css/whyjac.css";

    def:pub app() -> JsxElement {
        return <Router>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/about-us" element={<AboutPage/>}/>
                <Route path="/getting-started" element={<GettingStartedPage/>}/>
                <Route path="/built-with-jaseci" element={<BuiltWithPage/>}/>
                <Route path="/privacy-policy" element={<PrivacyPage/>}/>
            </Routes>
        </Router>;
    }
}
