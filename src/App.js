import React, { useEffect, Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from "axios";
import { CursorProvider } from "./components/CustomCursor";
import Layout from "./components/Layout/Layout";

// Import your page components














import ScrollToTop from "./components/ScrollToTop";


// Import the NotFound component you created
import NotFound from "./pages/NotFound";

// --- NEW: Import the RegistrationForm component ---





const Home = lazy(() => import("./pages/Home"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const Hybrids = lazy(() => import("./pages/Hybrids"));
const Webinars = lazy(() => import("./pages/Webinars"));
const Testimonials = lazy(() => import("./pages/Testimonials"));
const Blog = lazy(() => import("./pages/Blog"));
const Journals = lazy(() => import("./pages/Journals"));
const Contact = lazy(() => import("./pages/Contact"));
const BuyATicket = lazy(() => import("./pages/BuyATicket"));
const Committees = lazy(() => import("./pages/Committees"));
const Speakers = lazy(() => import("./pages/Speakers"));
const Schedule = lazy(() => import("./pages/Schedule"));
const Gallery = lazy(() => import("./components/Gallery/QuantumGallery"));
const CallForPapers = lazy(() => import("./pages/CallForPapers"));
const SuccessPage = lazy(() => import("./pages/SuccessPage"));
const TermsOfUse = lazy(() => import("./pages/TermsOfUse"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const RegistrationForm = lazy(() => import("./pages/RegistrationPageUpdated"));
const AllConferences = lazy(() => import("./pages/AllConferences"));
// --- NEW: Placeholder components for Stripe redirects ---
// These will be displayed when Stripe redirects the user back to your site
const StripeSuccessPage = () => (
  <div className="min-h-screen bg-green-100 flex items-center justify-center p-4 font-inter">
    <div className="bg-white p-8 rounded-xl shadow-2xl text-center border border-green-200">
      <h2 className="text-3xl font-bold text-green-700 mb-4">
        Payment Successful!
      </h2>
      <p className="text-gray-700 text-lg">
        Thank you for registering for the conference.
      </p>
      <p className="text-gray-600 text-base mt-2">
        Your registration is confirmed, and you will receive a confirmation
        email shortly.
      </p>
      <button
        onClick={() => (window.location.href = "/")} // Navigate back to home or another suitable page
        className="mt-6 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md shadow-lg transition duration-300 transform hover:scale-105"
      >
        Go to Home
      </button>
    </div>
  </div>
);

const StripeCancelPage = () => (
  <div className="min-h-screen bg-red-100 flex items-center justify-center p-4 font-inter">
    <div className="bg-white p-8 rounded-xl shadow-2xl text-center border border-red-200">
      <h2 className="text-3xl font-bold text-red-700 mb-4">
        Payment Cancelled
      </h2>
      <p className="text-gray-700 text-lg">
        Your Stripe payment was cancelled.
      </p>
      <p className="text-gray-600 text-base mt-2">
        You can try again or contact support if you encountered an issue.
      </p>
      <button
        onClick={() => (window.location.href = "/registration")} // Navigate back to registration form
        className="mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md shadow-lg transition duration-300 transform hover:scale-105"
      >
        Try Again
      </button>
    </div>
  </div>
);

// Define your API Base URL
// It's highly recommended to use environment variables for this in a real project:
// const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';
// For demonstration, hardcoding for now, but switch to env var in production.
const API_BASE_URL = (process.env.REACT_APP_BACKEND_URL || "https://backend-code-6vqy.onrender.com").trim().replace(/\/+$/, "");

function App() {
  useEffect(() => {
    const keepServerAwake = () => {
      fetch(`${API_BASE_URL}/`)
        .then(() => console.log("✅ Warm-up ping sent to backend."))
        .catch((err) => console.warn("⚠️ Warm-up ping failed:", err.message));
    };

    // Ping immediately on load
    keepServerAwake();

  }, []);

  useEffect(() => {
    const fetchAndStoreSourceToken = async () => {
      if (!localStorage.getItem("sourceToken")) {
        try {
          const urlParams = new URLSearchParams(window.location.search);
          const sourceId = urlParams.get("sourceId");
          const conferenceType = urlParams.get("conferenceType");
          const conferenceYear = urlParams.get("conferenceYear"); // if backend requires it

          if (!sourceId || !conferenceType) {
            console.error("❌ Missing sourceId or conferenceType in URL");
            return;
          }

          console.log(
            `Attempting to fetch source token for sourceId: ${sourceId}, conferenceType: ${conferenceType}, conferenceYear: ${
              conferenceYear || "N/A"
            }`
          );

          const response = await axios.get(
            `${API_BASE_URL}/api/source/generate-token?sourceId=${sourceId}&conferenceType=${conferenceType}${
              conferenceYear ? `&conferenceYear=${conferenceYear}` : ""
            }`
          );

          const token = response.data.token;
          localStorage.setItem("sourceToken", token);
          console.log("✅ Successfully fetched and stored new source token.");
        } catch (error) {
          console.error(
            "❌ Error fetching source token:",
            error.response ? error.response.data : error.message
          );
        }
      } else {
        console.log("Source token already exists in localStorage.");
      }
    };

    fetchAndStoreSourceToken();
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <CursorProvider>
        <Layout>
          <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center" role="status">Loading page...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/conference" element={<Hybrids />} />
            <Route path="/hybrid-events" element={<Hybrids />} />
            <Route path="/webinars" element={<Webinars />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/journals" element={<Journals />} />
            <Route path="/contact" element={<Contact />} />
            {/* Call for papers */}
            <Route path="/buy-a-ticket" element={<BuyATicket />} />
            <Route path="/buy-ticket" element={<BuyATicket />} />
            <Route path="/committees" element={<Committees />} />
            <Route path="/speakers" element={<Speakers />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/call-for-papers" element={<CallForPapers />} />
            <Route path="/conferences" element={<AllConferences />} />
            <Route path="/Conferences" element={<AllConferences />} />
            {/* --- Routes for the Registration Form --- */}
            <Route path="/terms-of-use" element={<TermsOfUse />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      {/* <Route path="/registration/:slug" element={<RegistrationForm/>} /> */}

            <Route path="/success" element={<SuccessPage />} />

            {/* --- Routes for Stripe payment redirects --- */}
            <Route path="/stripe-success" element={<StripeSuccessPage />} />
            <Route path="/stripe-cancel" element={<StripeCancelPage />} />
<Route path="/registration" element={<RegistrationForm />} />
            <Route path="/registration/:slug" element={<RegistrationForm />} />

            {/* Catch-all route for 404 Not Found pages */}
            <Route path="*" element={<NotFound />} />

          </Routes>
          </Suspense>
        </Layout>
      </CursorProvider>
    </Router>
  );
}

export default App;
