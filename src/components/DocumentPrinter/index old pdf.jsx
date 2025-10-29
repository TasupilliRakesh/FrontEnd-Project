import { useReactToPrint } from "react-to-print";
import { useEffect, useRef } from "react";
import invoiceLogo from "./files/invoiceLogo.png";
import "./print.css";
import { useInvoicePrinter } from "../../utils/useInvoicePrinter";

const Receipt = ({ onPrinted, content }) => {
  const componentRef = useRef(null);
  // console.log("going to print", componentRef);
  useEffect(() => {
    handlePrint();
  });
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: "Invoice",
    onAfterPrint: () => {
      if (onPrinted) onPrinted(); // callback to unmount
    },
  });
  return (
    <div className="p-6 hidden">
      {/* Receipt content */}
      <div
        ref={componentRef}
        className="bg-white text-black rounded-md p-6 shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <img src={invoiceLogo} alt="invoice" className="h-10" />
          <h1 className="text-xl font-bold">NITISH SOFTWARE SOLUTIONS</h1>
        </div>

        {/* Invoice details */}
        <div>
          <h1 className="text-center">INVOICE</h1>
          <div className="mb-12">
            <span className="text-black font-semibold">Date: </span>
            <span className="text-gray-700">02 June, 2030</span>
          </div>

          {/* Billing Information */}
          <div className="grid grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-black font-semibold mb-3">Billed to:</h3>
              <div className="text-gray-700 space-y-1">
                <div>Studio Shodwe</div>
                <div>123 Anywhere St., Any City</div>
                <div>hello@reallygreatsite.com</div>
              </div>
            </div>
            <div>
              <h3 className="text-black font-semibold mb-3">From:</h3>
              <div className="text-gray-700 space-y-1">
                <div>Olivia Wilson</div>
                <div>123 Anywhere St., Any City</div>
                <div>hello@reallygreatsite.com</div>
              </div>
            </div>
          </div>

          <p>Invoice #12345</p>
          <p>Date: 08 Sept 2025</p>
          <p>Customer: John Doe</p>
          <p>Amount: $500</p>
        </div>
      </div>

      {/* Print button (won’t show in print if hidden via CSS) */}
      <button
        onClick={handlePrint}
        className="block mx-auto mt-4 bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
      >
        Print / Save as PDF
      </button>
    </div>
  );
};

export default Receipt;
