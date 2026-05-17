import React from 'react';
import Header from "./components/header/Header"
import Main from "./components/main/Main"
import Gay from "./pages/Gay"
import Info from "./pages/Info"

import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './i18n'

function App() {
  return (
    <div>
        <Header />
          <main>
            <Routes>
              <Route path="/" element={<Main />} />
              <Route path="/gay" element={<Gay />} />
              <Route path="/info" element={<Info />}></Route>
            </Routes>
          </main>
      </div>
      )
}

      export default App
