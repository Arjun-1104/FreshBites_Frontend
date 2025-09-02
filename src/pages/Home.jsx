import React from "react";
import Header from "../components/Header";
import Banner from "../components/Banner";
import Menu from "../components/Menu";
import CardContainer from "../components/CardContainer";
import PreFooter from "../components/PreFooter";

const Home = () => {
  return (
    <>
      <Banner />
      <Menu />
      <CardContainer />
      <PreFooter />
    </>
  );
};

export default Home;
