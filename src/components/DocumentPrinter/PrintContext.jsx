// PrintContext.jsx
import { createContext, useContext, useRef } from "react";
import { useReactToPrint } from "react-to-print";

const PrintContext = createContext();

export const PrintProvider = ({ children }) => {
  const printRef = useRef();

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: "Invoice",
  });

  return (
    <PrintContext.Provider value={{ printRef, handlePrint }}>
      {children}
    </PrintContext.Provider>
  );
};

export const usePrint = () => useContext(PrintContext);
