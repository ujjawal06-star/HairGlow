import React from "react";
import Navbar from "../components/Navbar";
import Service from "../components/Service";
import Input from "../components/Input";
import Prices from "../components/Prices";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import Poster from "../components/Poster";
import Price from "../components/Price";
import Menu from "../components/Menu";
import Appoint from "../components/Appoint";
function Services() {
  return (
    <>
      <Navbar serve="active"/>
      <Poster head="Services"/>
      <Menu/>
      <Appoint/>
      <Price/>
      <Footer/>
    </>
  );
}

export default Services;
