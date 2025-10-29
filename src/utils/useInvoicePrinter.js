// useInvoicePrinter.js
import { useReactToPrint } from "react-to-print";
import { useRef } from "react";

export const useInvoicePrinter = () => {
  const componentRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: "Invoice",
  });

  return { componentRef, handlePrint };
};
