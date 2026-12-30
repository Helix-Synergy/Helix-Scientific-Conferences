import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from "react-helmet";
import axios from "axios";
import { X, Loader2, CreditCard } from "lucide-react";
import webinarsData from "../data/webinarsData1";
import hybridsData from "../data/hybridsData1";

const API_BASE_URL = (process.env.REACT_APP_BACKEND_URL || "https://backend-code-6vqy.onrender.com").trim().replace(/\/+$/, "");

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
};

const BuyATicket = () => {
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Checkout Form State
  const [selectedConference, setSelectedConference] = useState("");

  // Combine conferences for dropdown
  const allConferences = useMemo(() => {
    const webinarConfs = (webinarsData || []).map((conf) => ({
      id: conf.code,
      name: conf.title,
      type: "webinar",
      date: conf.date,
    }));

    const hybridConfs = (hybridsData || []).map((conf) => ({
      id: conf.code,
      name: conf.title,
      type: "hybrid",
      date: conf.date,
    }));

    const combined = [...hybridConfs, ...webinarConfs];

    // Deduplicate by id to prevent React key warnings
    const uniqueConfs = [];
    const seenIds = new Set();
    for (const conf of combined) {
      if (!seenIds.has(conf.id)) {
        seenIds.add(conf.id);
        uniqueConfs.push(conf);
      }
    }
    // Sort chronologically
    uniqueConfs.sort((a, b) => {
      const parseDate = (dateStr) => {
        if (!dateStr) return new Date(0);
        const match = dateStr.match(/([a-zA-Z]+\s+\d+).*?(\d{4})/);
        if (match) {
          return new Date(match[1] + ", " + match[2]);
        }
        return new Date(0);
      };
      return parseDate(a.date) - parseDate(b.date);
    });

    return uniqueConfs;
  }, []);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const conf = params.get("conference");
    if (conf) {
      setSelectedConference(conf);
      return;
    }

    // Fallback: Check document.referrer against known subdomains
    const referrer = document.referrer.toLowerCase();
    if (referrer) {
      const subdomainMap = {
        "agriregen": "AGRIREGEN-2027",
        "aidrug": "AIDRUG-2027",
        "ainurse": "AINURSE-2027",
        "asthesti": "AESTHETICA-2027",
        "bio1": "BIOCON-2027",
        "cellgene": "CELLGENE-2027",
        "digipath": "DIGIPATH-2027",
        "er-summit": "ER-SUMMIT-2027",
        "foodmicro": "FOODMICRO-2027",
        "foodtech": "FOODTECH-2027",
        "food_meet": "FOODMEET-2027",
        "foodmeet": "FOODMEET-2027",
        "matenergy": "MATENERGY-2027",
        "medicalve": "MEDICLAVE-2027",
        "mediclave": "MEDICLAVE-2027",
        "microbiome": "MICROBIOME-2027",
        "millets": "MILLETS-2027",
        "nurselead": "NURSELEAD-2027",
        "nursesummit": "NURSESUMMIT-2027",
        "pharmaccess": "PHARMACCESS-2027",
        "pharmatech": "PHARMATECH-2027",
        "precisionmedicine": "PRECISIONMEDICINE-2027",
        "quantumtech": "QUANTUMTECH-2027",
        "raredisease": "RAREDISEASE-2027",
        "smartmaterials": "SMARTMATERIALS-2027",
        "synbio": "SYNBIO-2027",
        "zerotrust": "ZEROTRUSTAI-2027"
      };

      for (const [key, id] of Object.entries(subdomainMap)) {
        if (referrer.includes(key)) {
          setSelectedConference(id);
          return;
        }
      }

      // If not found in map, fallback to checking link properties
      const matchedConf = allConferences.find(c => c.link && referrer.includes(c.link.toLowerCase()));
      if (matchedConf) {
        setSelectedConference(matchedConf.id);
      }
    }
  }, [allConferences]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNum, setMobileNum] = useState("");
  const [university, setUniversity] = useState("");
  const [affiliation, setAffiliation] = useState("");
  const [billingAddress, setBillingAddress] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [sameAsBilling, setSameAsBilling] = useState(false);
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [completedRegistrationId, setCompletedRegistrationId] = useState(null);

  // Refund Policy state
  const [isPolicyAccepted, setIsPolicyAccepted] = useState(false);
  const [policyModalOpen, setPolicyModalOpen] = useState(false);

  const ticketOptions = [
    { id: 'eposter', name: 'e- poster', price: 199, features: ['Digital poster display', 'Abstract in conference proceedings', 'Certificate of participation'] },
    { id: 'poster', name: 'Poster Presentation', price: 399, features: ['Physical poster board', 'Networking sessions', 'Abstract in conference proceedings', 'Certificate of participation'] },
    { id: 'video', name: 'Video Presentation', price: 499, features: ['Pre-recorded video slot', 'Q&A session access', 'Certificate of participation', 'Abstract in conference proceedings'] },
    { id: 'oral', name: 'Oral Presentation', price: 899, features: ['Live speaking slot', 'Full conference access', 'Gala Lunch', 'Certificate of participation'] },
    { id: 'delegate', name: 'Delegate', price: 349, features: ['Full conference access', 'Conference materials', 'Gala Lunch', 'Certificate of participation'] },
    { id: 'suitA', name: 'Suit - A', price: 1199, features: ['VIP conference access', 'Accommodation included', 'Gala Lunch', 'Premium seating', 'Certificate of participation'] },
    { id: 'suitB', name: 'Suit - B', price: 1399, features: ['Premium VIP access', 'Accommodation included', 'Airport transfer', 'Exclusive networking', 'Certificate of participation'] },
    { id: 'accompanying', name: 'Accompanying Person', price: 349, features: ['Access to exhibition area', 'Gala Lunch'] },
    { id: 'extraStay', name: 'Extra N- Stay', price: 249, features: ['Additional night stay', 'Breakfast included', 'Hotel amenities access'] },
    { id: 'article', name: 'Article Publication', price: 1299, features: ['Peer review process', 'Publication in journal', 'DOI assignment', 'Open access', 'Certificate of participation'] },
    { id: 'exhibitor', name: 'Exhibitor', price: 3999, features: ['Exhibition booth space', 'Brand visibility', '2 Delegate passes', 'Lead generation access', 'Certificate of participation'] },
    { id: 'virtual', name: 'Virtual Presentation', price: 449, features: ['Live virtual speaking slot', 'Certificate of participation', 'Abstract in conference proceedings', 'Q&A session access'] },
  ];

  const handleTogglePlan = (option) => {
    setCart((prev) => {
      if (prev.some((item) => item.id === option.id)) {
        return prev.filter((item) => item.id !== option.id);
      } else {
        return [...prev, option];
      }
    });
  };

  const handleCloseModal = () => {
    if (paymentSuccess) {
      setCart([]);
    }
    setIsModalOpen(false);
    setError(null);
    setPaymentSuccess(false);
    setCompletedRegistrationId(null);
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!selectedConference || !firstName || !lastName || !email || !mobileNum || !university || !affiliation || !billingAddress || (!sameAsBilling && !shippingAddress) || !city || !country) {
      setError("Please fill out all required fields.");
      return;
    }

    if (!isPolicyAccepted) {
      setError("Please agree to the Registration Refund Policy to proceed.");
      return;
    }

    setIsLoading(true);
    setError(null);

    const confDetails = allConferences.find((c) => c.id === selectedConference);

    const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

    const registrationData = {
      conferenceId: confDetails.id,
      conferenceName: confDetails.name,
      conferenceDate: confDetails.date,
      totalAmount: totalAmount,
      orderDetails: cart.map(item => ({
          name: item.name,
          description: `Ticket for ${confDetails.name}`,
          price: item.price,
          quantity: 1
      })),
      participantInfo: {
        fullName: `${firstName} ${lastName}`,
        email: email,
        mobileNum: mobileNum,
        university: university,
        affiliation: affiliation,
        billingAddress: billingAddress,
        shippingAddress: sameAsBilling ? billingAddress : shippingAddress,
        city: city,
        country: country,
      },
    };

    try {
      const res = await loadRazorpayScript();
      if (!res) {
        setError("Razorpay SDK failed to load. Are you online?");
        setIsLoading(false);
        return;
      }

      // Initiate payment
      const response = await axios.post(`${API_BASE_URL}/api/payment/initiate`, registrationData, {
        headers: {
          'Authorization': 'Bearer DIRECT_REGISTRATION_SOURCE_ID'
        }
      });

      if (response.data && response.data.orderId) {
        const { orderId, amount, currency, registrationId } = response.data;

        const options = {
          key: process.env.REACT_APP_RAZORPAY_KEY_ID || "rzp_test_MOCK_KEY_ID", // Replace with real Razorpay Key ID
          amount: amount,
          currency: currency,
          name: "Helix Conferences",
          description: `Ticket Registration for ${confDetails.name}`,
          image: "/Images/Helix.png",
          order_id: orderId,
          handler: async function (response) {
            try {
              setIsLoading(true);
              const verifyRes = await axios.post(`${API_BASE_URL}/api/payment/verify`, {
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                registrationId: registrationId
              });

              if (verifyRes.data.success) {
                setCompletedRegistrationId(registrationId);
                setPaymentSuccess(true);
              } else {
                setError("Payment verification failed.");
              }
            } catch (err) {
              console.error("Verification error:", err);
              setError("Payment verification failed. Please contact support.");
            } finally {
              setIsLoading(false);
            }
          },
          prefill: {
            name: `${firstName} ${lastName}`,
            email: email,
            contact: mobileNum
          },
          notes: {
            address: billingAddress
          },
          theme: {
            color: "#6D28D9"
          }
        };

        const paymentObject = new window.Razorpay(options);
        paymentObject.on('payment.failed', function (response) {
          setError(response.error.description || "Payment failed.");
        });
        paymentObject.open();

      } else {
        setError("Failed to initiate checkout. No order ID returned.");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      setError(err.response?.data?.message || "Failed to initiate checkout. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden text-white py-20 px-4 bg-gray-900 font-sans">
      <Helmet>
        <title>Buy a Ticket | Conference Registration</title>
      </Helmet>

      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(circle at center, #4A2868, #2E659A)',
          backgroundSize: '200% 200%',
          animation: 'radial-pulse 8s infinite ease-in-out',
        }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
      </div>

      <div className="container mx-auto relative z-10 max-w-7xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-6 animate-fade-in-up pt-10">
          Secure Your Slot
        </h1>

        <p className="text-lg md:text-xl text-center mb-16 max-w-2xl mx-auto text-gray-200">
          Choose the registration category that best suits your needs and join us for an unforgettable experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-center items-stretch">
          {[...ticketOptions].sort((a, b) => a.price - b.price).map((option, index) => (
            <motion.div
              key={option.id}
              className={`relative bg-gray-800 rounded-2xl shadow-xl p-6 w-full text-center border-2 flex flex-col transform transition-all duration-300 ease-out-quad cursor-pointer hover:shadow-2xl border-transparent hover:border-blue-400`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (index % 4) * 0.1, duration: 0.5, ease: "easeOut" }}
              whileHover={{ y: -5 }}
              onClick={() => handleTogglePlan(option)}
            >
              <div className={`mx-auto mb-6 px-4 py-1.5 rounded-full text-white font-bold text-sm shadow-md inline-block ${cart.some(item => item.id === option.id) ? 'bg-green-600' : 'bg-blue-600'}`}>
                {option.name}
              </div>
              <div className="flex-grow flex flex-col items-center">
                <h2 className="text-4xl font-extrabold mb-6 text-white">${option.price}</h2>
                <ul className="text-gray-300 text-left space-y-3 mb-8 w-full flex-grow">
                  {option.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      <svg className="w-5 h-5 mr-2 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleTogglePlan(option);
                }}
                className={`mt-auto w-full py-3 rounded-xl text-white font-bold text-sm transition-all duration-300 transform shadow-md flex items-center justify-center gap-2 ${
                  cart.some((item) => item.id === option.id)
                    ? "bg-red-500 hover:bg-red-600 hover:shadow-lg"
                    : "bg-gray-700 hover:bg-green-500 hover:shadow-lg"
                }`}
              >
                {cart.some((item) => item.id === option.id) ? (
                  <>
                    <X size={18} /> Remove from Cart
                  </>
                ) : (
                  <>
                    <CreditCard size={18} /> Add to Cart
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Checkout Button */}
      <AnimatePresence>
        {cart.length > 0 && !isModalOpen && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 p-4 z-40 flex justify-center pointer-events-none"
          >
            <div className="bg-gray-800 border border-gray-700 shadow-2xl rounded-2xl p-4 w-full max-w-2xl flex items-center justify-between pointer-events-auto">
              <div>
                <p className="text-gray-300 text-sm">Cart Summary</p>
                <p className="text-white font-bold text-lg">
                  {cart.length} item{cart.length !== 1 ? 's' : ''} • ${cart.reduce((sum, item) => sum + item.price, 0)}
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-lg flex items-center gap-2"
              >
                Proceed to Checkout <CreditCard size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {isModalOpen && cart.length > 0 && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={handleCloseModal}
            ></motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl relative z-10 overflow-hidden text-gray-800"
            >
              <div className="p-6 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Checkout</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {cart.length} item{cart.length !== 1 ? 's' : ''} - <span className="font-semibold text-green-600">${cart.reduce((sum, item) => sum + item.price, 0)}</span>
                  </p>
                </div>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-400 hover:text-gray-600 hover:bg-gray-200 p-2 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {paymentSuccess ? (
                <div className="p-10 flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center">
                    <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Payment Successful!</h2>
                  <p className="text-gray-500">
                    Thank you for your registration. Your payment was successful and a receipt has been emailed to you.
                  </p>
                  <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4 w-full">
                    <a
                      href={`${API_BASE_URL}/api/payment/receipt/${completedRegistrationId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-3 px-6 rounded-xl font-bold flex justify-center items-center space-x-2 transition-all shadow-lg"
                    >
                      <CreditCard size={18} />
                      <span>Download Receipt</span>
                    </a>
                    <button
                      onClick={handleCloseModal}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 px-6 rounded-xl font-semibold transition-all border border-gray-200"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col md:flex-row h-[70vh]">
                  <div className="md:w-1/3 bg-gray-50 border-r border-gray-200 p-6 lg:p-8 flex flex-col overflow-y-auto">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h3>
                    <div className="bg-white rounded-xl p-5 border border-gray-200 mb-6 flex-1 shadow-sm overflow-y-auto">
                      <div className="flex flex-col gap-4 mb-4">
                        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Plans</p>
                        {cart.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                            <p className="text-sm font-bold text-gray-900">{item.name}</p>
                            <p className="text-sm font-semibold text-gray-700">${item.price}</p>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-gray-100 pt-4 mb-4">
                        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">Conference</p>
                        {selectedConference ? (
                          <p className="text-gray-700 text-sm">
                            {allConferences.find(c => c.id === selectedConference)?.name || selectedConference}
                          </p>
                        ) : (
                          <p className="text-red-500 text-sm">Please select a conference</p>
                        )}
                      </div>
                      <div className="border-t border-gray-100 pt-4 mt-auto">
                        <div className="flex justify-between items-center">
                          <p className="text-gray-500">Total</p>
                          <p className="text-xl font-bold text-gray-900">${cart.reduce((sum, item) => sum + item.price, 0)}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleCheckout} className="md:w-2/3 p-6 lg:p-8 overflow-y-auto custom-scrollbar flex flex-col h-full bg-white">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                        <CreditCard className="mr-2 text-blue-600" size={20} />
                        Registration Details
                      </h3>
                      {error && (
                        <div className="p-3 mb-4 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200">
                          {error}
                        </div>
                      )}

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Select Conference *</label>
                          <select
                            value={selectedConference}
                            onChange={(e) => setSelectedConference(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
                            required
                          >
                            <option value="" disabled>-- Select an Event --</option>
                            {allConferences.map((conf) => (
                              <option key={conf.id} value={conf.id}>
                                {conf.name} {conf.date ? `(${conf.date})` : ''}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                            <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                            <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Mail ID *</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Num *</label>
                            <input type="tel" value={mobileNum} onChange={(e) => setMobileNum(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">University *</label>
                            <input type="text" value={university} onChange={(e) => setUniversity(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Affiliation *</label>
                            <input type="text" value={affiliation} onChange={(e) => setAffiliation(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Billing Address *</label>
                          <textarea value={billingAddress} onChange={(e) => setBillingAddress(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" rows="2" required></textarea>
                        </div>

                        <div className="flex items-center gap-2">
                          <input type="checkbox" id="sameAsBilling" checked={sameAsBilling} onChange={(e) => setSameAsBilling(e.target.checked)} className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                          <label htmlFor="sameAsBilling" className="text-sm font-medium text-gray-700 cursor-pointer">Shipping same as billing</label>
                        </div>

                        {!sameAsBilling && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Shipping Address *</label>
                            <textarea value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" rows="2" required={!sameAsBilling}></textarea>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                            <input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Country *</label>
                            <select value={country} onChange={(e) => setCountry(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white" required>
                              <option value="">Select your country</option>
                              <option value="Afghanistan">Afghanistan</option>
                              <option value="Albania">Albania</option>
                              <option value="Algeria">Algeria</option>
                              <option value="Andorra">Andorra</option>
                              <option value="Angola">Angola</option>
                              <option value="Antigua and Barbuda">Antigua and Barbuda</option>
                              <option value="Argentina">Argentina</option>
                              <option value="Armenia">Armenia</option>
                              <option value="Australia">Australia</option>
                              <option value="Austria">Austria</option>
                              <option value="Azerbaijan">Azerbaijan</option>
                              <option value="Bahamas">Bahamas</option>
                              <option value="Bahrain">Bahrain</option>
                              <option value="Bangladesh">Bangladesh</option>
                              <option value="Barbados">Barbados</option>
                              <option value="Belarus">Belarus</option>
                              <option value="Belgium">Belgium</option>
                              <option value="Belize">Belize</option>
                              <option value="Benin">Benin</option>
                              <option value="Bhutan">Bhutan</option>
                              <option value="Bolivia">Bolivia</option>
                              <option value="Bosnia and Herzegovina">Bosnia and Herzegovina</option>
                              <option value="Botswana">Botswana</option>
                              <option value="Brazil">Brazil</option>
                              <option value="Brunei">Brunei</option>
                              <option value="Bulgaria">Bulgaria</option>
                              <option value="Burkina Faso">Burkina Faso</option>
                              <option value="Burundi">Burundi</option>
                              <option value="Cabo Verde">Cabo Verde</option>
                              <option value="Cambodia">Cambodia</option>
                              <option value="Cameroon">Cameroon</option>
                              <option value="Canada">Canada</option>
                              <option value="Central African Republic">Central African Republic</option>
                              <option value="Chad">Chad</option>
                              <option value="Chile">Chile</option>
                              <option value="China">China</option>
                              <option value="Colombia">Colombia</option>
                              <option value="Comoros">Comoros</option>
                              <option value="Congo (Republic of the)">Congo (Republic of the)</option>
                              <option value="Costa Rica">Costa Rica</option>
                              <option value="Côte d’Ivoire">Côte d’Ivoire</option>
                              <option value="Croatia">Croatia</option>
                              <option value="Cuba">Cuba</option>
                              <option value="Cyprus">Cyprus</option>
                              <option value="Czechia">Czechia</option>
                              <option value="Democratic Republic of the Congo">Democratic Republic of the Congo</option>
                              <option value="Denmark">Denmark</option>
                              <option value="Djibouti">Djibouti</option>
                              <option value="Dominica">Dominica</option>
                              <option value="Dominican Republic">Dominican Republic</option>
                              <option value="Ecuador">Ecuador</option>
                              <option value="Egypt">Egypt</option>
                              <option value="El Salvador">El Salvador</option>
                              <option value="Equatorial Guinea">Equatorial Guinea</option>
                              <option value="Eritrea">Eritrea</option>
                              <option value="Estonia">Estonia</option>
                              <option value="Eswatini">Eswatini</option>
                              <option value="Ethiopia">Ethiopia</option>
                              <option value="Fiji">Fiji</option>
                              <option value="Finland">Finland</option>
                              <option value="France">France</option>
                              <option value="Gabon">Gabon</option>
                              <option value="Gambia">Gambia</option>
                              <option value="Georgia">Georgia</option>
                              <option value="Germany">Germany</option>
                              <option value="Ghana">Ghana</option>
                              <option value="Greece">Greece</option>
                              <option value="Grenada">Grenada</option>
                              <option value="Guatemala">Guatemala</option>
                              <option value="Guinea">Guinea</option>
                              <option value="Guinea-Bissau">Guinea-Bissau</option>
                              <option value="Guyana">Guyana</option>
                              <option value="Haiti">Haiti</option>
                              <option value="Honduras">Honduras</option>
                              <option value="Hungary">Hungary</option>
                              <option value="Iceland">Iceland</option>
                              <option value="India">India</option>
                              <option value="Indonesia">Indonesia</option>
                              <option value="Iran">Iran</option>
                              <option value="Iraq">Iraq</option>
                              <option value="Ireland">Ireland</option>
                              <option value="Israel">Israel</option>
                              <option value="Italy">Italy</option>
                              <option value="Jamaica">Jamaica</option>
                              <option value="Japan">Japan</option>
                              <option value="Jordan">Jordan</option>
                              <option value="Kazakhstan">Kazakhstan</option>
                              <option value="Kenya">Kenya</option>
                              <option value="Kiribati">Kiribati</option>
                              <option value="Kuwait">Kuwait</option>
                              <option value="Kyrgyzstan">Kyrgyzstan</option>
                              <option value="Laos">Laos</option>
                              <option value="Latvia">Latvia</option>
                              <option value="Lebanon">Lebanon</option>
                              <option value="Lesotho">Lesotho</option>
                              <option value="Liberia">Liberia</option>
                              <option value="Libya">Libya</option>
                              <option value="Liechtenstein">Liechtenstein</option>
                              <option value="Lithuania">Lithuania</option>
                              <option value="Luxembourg">Luxembourg</option>
                              <option value="Madagascar">Madagascar</option>
                              <option value="Malawi">Malawi</option>
                              <option value="Malaysia">Malaysia</option>
                              <option value="Maldives">Maldives</option>
                              <option value="Mali">Mali</option>
                              <option value="Malta">Malta</option>
                              <option value="Marshall Islands">Marshall Islands</option>
                              <option value="Mauritania">Mauritania</option>
                              <option value="Mauritius">Mauritius</option>
                              <option value="Mexico">Mexico</option>
                              <option value="Micronesia">Micronesia</option>
                              <option value="Moldova">Moldova</option>
                              <option value="Monaco">Monaco</option>
                              <option value="Mongolia">Mongolia</option>
                              <option value="Montenegro">Montenegro</option>
                              <option value="Morocco">Morocco</option>
                              <option value="Mozambique">Mozambique</option>
                              <option value="Myanmar">Myanmar</option>
                              <option value="Namibia">Namibia</option>
                              <option value="Nauru">Nauru</option>
                              <option value="Nepal">Nepal</option>
                              <option value="Netherlands">Netherlands</option>
                              <option value="New Zealand">New Zealand</option>
                              <option value="Nicaragua">Nicaragua</option>
                              <option value="Niger">Niger</option>
                              <option value="Nigeria">Nigeria</option>
                              <option value="North Korea">North Korea</option>
                              <option value="North Macedonia">North Macedonia</option>
                              <option value="Norway">Norway</option>
                              <option value="Oman">Oman</option>
                              <option value="Pakistan">Pakistan</option>
                              <option value="Palau">Palau</option>
                              <option value="Palestine">Palestine</option>
                              <option value="Panama">Panama</option>
                              <option value="Papua New Guinea">Papua New Guinea</option>
                              <option value="Paraguay">Paraguay</option>
                              <option value="Peru">Peru</option>
                              <option value="Philippines">Philippines</option>
                              <option value="Poland">Poland</option>
                              <option value="Portugal">Portugal</option>
                              <option value="Qatar">Qatar</option>
                              <option value="Romania">Romania</option>
                              <option value="Russia">Russia</option>
                              <option value="Rwanda">Rwanda</option>
                              <option value="Saint Kitts and Nevis">Saint Kitts and Nevis</option>
                              <option value="Saint Lucia">Saint Lucia</option>
                              <option value="Saint Vincent and the Grenadines">Saint Vincent and the Grenadines</option>
                              <option value="Samoa">Samoa</option>
                              <option value="San Marino">San Marino</option>
                              <option value="Sao Tome and Principe">Sao Tome and Principe</option>
                              <option value="Saudi Arabia">Saudi Arabia</option>
                              <option value="Senegal">Senegal</option>
                              <option value="Serbia">Serbia</option>
                              <option value="Seychelles">Seychelles</option>
                              <option value="Sierra Leone">Sierra Leone</option>
                              <option value="Singapore">Singapore</option>
                              <option value="Slovakia">Slovakia</option>
                              <option value="Slovenia">Slovenia</option>
                              <option value="Solomon Islands">Solomon Islands</option>
                              <option value="Somalia">Somalia</option>
                              <option value="South Africa">South Africa</option>
                              <option value="South Korea">South Korea</option>
                              <option value="South Sudan">South Sudan</option>
                              <option value="Spain">Spain</option>
                              <option value="Sri Lanka">Sri Lanka</option>
                              <option value="Sudan">Sudan</option>
                              <option value="Suriname">Suriname</option>
                              <option value="Sweden">Sweden</option>
                              <option value="Switzerland">Switzerland</option>
                              <option value="Syria">Syria</option>
                              <option value="Taiwan">Taiwan</option>
                              <option value="Tajikistan">Tajikistan</option>
                              <option value="Tanzania">Tanzania</option>
                              <option value="Thailand">Thailand</option>
                              <option value="Timor-Leste">Timor-Leste</option>
                              <option value="Togo">Togo</option>
                              <option value="Tonga">Tonga</option>
                              <option value="Trinidad and Tobago">Trinidad and Tobago</option>
                              <option value="Tunisia">Tunisia</option>
                              <option value="Türkiye">Türkiye</option>
                              <option value="Turkmenistan">Turkmenistan</option>
                              <option value="Tuvalu">Tuvalu</option>
                              <option value="Uganda">Uganda</option>
                              <option value="Ukraine">Ukraine</option>
                              <option value="United Arab Emirates">United Arab Emirates</option>
                              <option value="United Kingdom">United Kingdom</option>
                              <option value="United States">United States</option>
                              <option value="Uruguay">Uruguay</option>
                              <option value="Uzbekistan">Uzbekistan</option>
                              <option value="Vanuatu">Vanuatu</option>
                              <option value="Vatican City">Vatican City</option>
                              <option value="Venezuela">Venezuela</option>
                              <option value="Vietnam">Vietnam</option>
                              <option value="Yemen">Yemen</option>
                              <option value="Zambia">Zambia</option>
                              <option value="Zimbabwe">Zimbabwe</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 mb-2 flex items-start text-left bg-gray-50 p-4 rounded-xl border border-gray-200">
                      <input
                        type="checkbox"
                        id="refundPolicyCheckout"
                        required
                        checked={isPolicyAccepted}
                        onChange={(e) => setIsPolicyAccepted(e.target.checked)}
                        className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                      />
                      <label htmlFor="refundPolicyCheckout" className="ml-3 text-sm text-gray-700 cursor-pointer">
                        I have read, understood, and agreed to the <a href="/Refundpolicy.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-bold underline cursor-pointer hover:text-blue-800">Registration Refund Policy</a>.
                      </label>
                    </div>

                    {error && (
                      <div className="p-3 mb-4 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200 shadow-sm animate-pulse">
                        {error}
                      </div>
                    )}

                    <div className="pt-6 border-t border-gray-100">
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 flex justify-center items-center gap-2 disabled:bg-blue-400"
                      >
                        {isLoading ? (
                          <><Loader2 className="animate-spin" size={20} /> Processing...</>
                        ) : (
                          <>Pay Now (${cart.reduce((sum, item) => sum + item.price, 0)})</>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Registration Refund Policy Modal (Replaced by direct PDF link) */}
    </div>
  );
};

export default BuyATicket;