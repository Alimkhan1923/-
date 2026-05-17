import React from "react";
import Header from "../components/header/Header";
import { Outlet } from "react-router-dom";

const CarPage = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default CarPage;
