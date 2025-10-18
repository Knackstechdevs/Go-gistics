import React, { createContext, useState } from "react";
import { testimonialsData } from "../assets/assets";

export const StoreContext = createContext();

const StoreContextProvider = (props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [background, setBackground] = useState('');

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 3) % testimonialsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) =>
        (prevIndex - 3 + testimonialsData.length) % testimonialsData.length
    );
  };

  const backgroundHandler = (cssBackground) => {
    setBackground(cssBackground);
  };

  
  const contextValue = {
    handleNext,
    handlePrev,
    currentIndex,
    setCurrentIndex,
    background,
    setBackground,
    backgroundHandler,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
