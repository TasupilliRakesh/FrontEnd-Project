import React, { useEffect, useState } from "react";
import axios from "axios";
import { fetchRazorpayType } from "../../redux/reducers/razorpaygetTypeSlice";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

const Razorpay = () => {
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  let userData1;
  if (location.state === "loginPage") {
    userData1 = JSON.parse(localStorage.getItem("loginError"));
  } else {
    userData1 = JSON.parse(localStorage.getItem("registration data"));
  }

  const { fetchData: fetchData1 } = useSelector(
    (state) => state.rootReducer.razorpayTypeReducer
  );
  const { fetchrazorpayTypeData, razorpayTypeDataFetchStatus } = fetchData1;
  useEffect(() => {
    getData1();
  }, [dispatch]);
  const getData1 = () => dispatch(fetchRazorpayType());
  const firstPlan = fetchrazorpayTypeData?.[0];
  const secondPlan = fetchrazorpayTypeData?.[1];
  const thirdPlan = fetchrazorpayTypeData?.[2];

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => console.log("Razorpay script loaded");
    script.onerror = () => console.error("Razorpay SDK failed to load.");
    document.body.appendChild(script);
  }, []);

  const handlelogin = () => {
    navigate("/login");
  };

  const handlepay = async (amount, planId) => {
    const selectedPlan = fetchrazorpayTypeData?.find((p) => p.id === planId);

    // if (!selectedPlan) {
    //   alert("Invalid plan selected.");
    //   return;
    // }

    try {
      const response = await axios.post(
        "https://hotel.nssorg.com/NSS/subscribe/create-order",
        {
          planId,
          currency: "INR",
          amount,
          email: userData1.email,
          phone: userData1.phoneNo,
        }
      );

      const orderData = response.data;

      const options = {
        key: "rzp_test_jdr3a3IIfKYbvq",
        amount: orderData.amount * 100,
        currency: orderData.currency,
        name: "Nithish Software Soluctions Pvt Ltd",
        description: `Payment for Order ${orderData.orderId}`,
        order_id: orderData.orderId,
        handler: async function (paymentResponse) {
          try {
            const verifyResponse = await axios.post(
              "https://hotel.nssorg.com/NSS/subscribe/add",
              {
                userId: userData1?.userId,
                planId,
                planDuration: selectedPlan.planDuration,
                currency: orderData.currency,
                email: userData1.emailId,
                phone: userData1.phoneNo,
                receipt: `receipt_${orderData.orderId}`,
                razorpayOrderId: paymentResponse.razorpay_order_id,
                razorpayPaymentId: paymentResponse.razorpay_payment_id,
                razorpaySignature: paymentResponse.razorpay_signature,
                paymentMethod:
                  paymentResponse.razorpay_methodrazorpay_method || "unknown",
                status: "SUCCESS",
                failureReason: null,
              }
            );
            setPaymentSuccess(true);
            setSuccessMessage("Payment was successful and stored!");
          } catch (error) {
            alert(
              `Failed to record payment: ${
                error.response?.data || error.message
              }`
            );
          }
        },
        prefill: {
          name: userData1?.name,
          email: userData1?.emailId,
          contact: userData1?.phoneNo,
        },
        theme: {
          color: "#F2C94C",
        },
        modal: {
          ondismiss: async () => {
            try {
              await axios.post("https://hotel.nssorg.com/NSS/subscribe/add", {
                userId: userData1?.userId,
                planId,
                planDuration: selectedPlan.planDuration,
                currency: orderData.currency,
                email: userData1.emailId,
                phone: userData1.phoneNo,
                receipt: `receipt_${orderData.orderId}`,
                razorpayOrderId: orderData.orderId,
                razorpayPaymentId: null,
                razorpaySignature: null,
                paymentMethod: "unknown",
                status: "CANCELLED",
                failureReason: "User cancelled",
              });
              setSuccessMessage("Payment was cancelled.");
              setPaymentSuccess(false);
            } catch (error) {
              alert(
                `Failed to record cancellation: ${
                  error.response?.data || error.message
                }`
              );
            }
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", async function (response) {
        try {
          await axios.post("https://hotel.nssorg.com/NSS/subscribe/add", {
            userId: userData1?.userId,
            planId,
            planDuration: selectedPlan.planDuration,
            currency: orderData.currency,
            email: userData1.emailId,
            phone: userData1.phoneNo,
            receipt: `receipt_${orderData.orderId}`,
            razorpayOrderId:
              response.error.metadata?.order_id || orderData.orderId,
            razorpayPaymentId: response.error.metadata?.payment_id || null,
            razorpaySignature: null,
            paymentMethod: response.error.metadata?.payment_method || "unknown",
            status: "FAILED",
            failureReason: response.error.description || "Payment failed",
          });
          setSuccessMessage("Payment failed. Please try again.");
          setPaymentSuccess(false);
        } catch (error) {
          alert(
            `Failed to record failed payment: ${
              error.response?.data || error.message
            }`
          );
        }
      });

      rzp.open();
    } catch (error) {
      // console.error("Error initiating Razorpay payment:", error);
      alert(`Error: ${error.response?.data || error.message}`);
    }
  };

  return (
    <div className="w-full justify-center h-screen overflow-y-auto items-center pt-5 lg:pt-20 bg-[#1E2D2B]">
      <h1 className="lg:text-[35px] sm:text-[27px] text-[20px] font-bold text-center mb-4 text-white">
        Subscription <span className="text-red-500">Plans</span>
      </h1>

      <div className="w-full pt-5 sm:pt-10 lg:pt-20 flex justify-center items-center">
        <div className="flex justify-evenly m-auto flex-wrap w-[70%] gap-5">
          {/* Monthly */}
          {/* <div className='bg-[#1976D2] rounded-md w-full sm:w-[40%] lg:w-[30%] py-8 px-5 flex justify-center items-center'>
            <div className='m-auto space-y-4'>
              <h1 className='text-white text-center font-semibold'>Monthly</h1>
              <p className='text-white text-center text-[11px]'>map</p>
              <p className='text-white text-center'>₹1000</p>
              <button className='px-11 rounded-md bg-white text-red-500' onClick={() => handlepay(1000)}>Buy Now</button>
            </div>
          </div> */}
          <div className="bg-[#1976D2] rounded-md w-full sm:w-[40%] lg:w-[30%] py-8 px-5 flex justify-center items-center">
            <div className="m-auto space-y-4">
              <h1 className="text-white text-center font-semibold">
                {firstPlan?.planDuration}
              </h1>
              <p className="text-white text-center text-[11px]">
                {firstPlan?.planDesc}
              </p>
              <p className="text-white text-center">₹{firstPlan?.planAmount}</p>
              <div className="m-auto flex justify-center text-center">
                <button
                  className="px-11 rounded-md bg-white text-red-500"
                  // onClick={() => handlepay(firstPlan?.planAmount)}
                  onClick={() =>
                    handlepay(firstPlan?.planAmount, firstPlan?.id)
                  }
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>

          {/* Half Yearly */}
          <div className="bg-[#FFCC00] rounded-md w-full sm:w-[40%] lg:w-[30%] py-8 px-5 flex justify-center items-center">
            <div className="m-auto space-y-4">
              <h1 className="text-center font-semibold">
                {secondPlan?.planDuration}
              </h1>
              <p className="text-center text-[11px]">{secondPlan?.planDesc}</p>
              <p className="text-center">₹{secondPlan?.planAmount}</p>
              <div className="m-auto flex justify-center items-center">
                <button
                  className="px-11 rounded-md  bg-white text-red-500"
                  // onClick={() => handlepay(secondPlan?.planAmount)}
                  onClick={() =>
                    handlepay(secondPlan?.planAmount, secondPlan?.id)
                  }
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>

          {/* Yearly */}
          <div className="bg-[#E70000] rounded-md w-full sm:w-[40%] lg:w-[30%] py-8 px-5 flex justify-center items-center">
            <div className="m-auto space-y-4">
              <h1 className="text-white text-center font-semibold">
                {thirdPlan?.planDuration}
              </h1>
              <p className="text-white text-center text-[11px]">
                {thirdPlan?.planDesc}
              </p>
              <p className="text-white text-center">₹{thirdPlan?.planAmount}</p>
              <div className="m-auto flex justify-center items-center">
                <button
                  className="px-11 rounded-md bg-white text-red-500"
                  // onClick={() => handlepay(thirdPlan?.planAmount)}
                  onClick={() =>
                    handlepay(thirdPlan?.planAmount, thirdPlan?.id)
                  }
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {paymentSuccess && (
        <div className="m-auto text-center w-fit p-5">
          <button
            className="border-2 text-white bg-green-600 px-5 py-2 rounded-md w-full"
            onClick={handlelogin}
          >
            Go to Login
          </button>
        </div>
      )}
    </div>
  );
};

export default Razorpay;
