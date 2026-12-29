import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Poster from "../components/Poster";
import Menu from "../components/Menu";
import Price from "../components/Price";
import Appoint from "../components/Appoint";

function Services() {
  return (
    <>
      <Navbar serve="active" />
      <Poster head="Services & Pricing" />
      <Menu />
      <Price />
      <Appoint />
      <Footer />
    </>
  );
}

export default Services;
