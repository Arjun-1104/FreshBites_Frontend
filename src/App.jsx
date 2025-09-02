
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Home from "./pages/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./components/About";
import ContactUs from "./components/ContactUs";
import Cart from "./components/Cart";
import Order from "./components/Order";
import Signup from "./components/Signup";
import MyOrders from "./components/MyOrders";
import { useSelector } from "react-redux";

export const App = () => {
    const {isSignIn, isSignUp} = useSelector((state) => state.feature) 

  return (
    <>
      <div className="mx-3 sm:mx-5 md:mx-14 lg:mx-20 xl:mx-30">
        {
          <Router>
            <Header />
            {isSignIn && <Login />}
            {isSignUp && <Signup />}
            <Routes>
              <Route path="/" element={<Home />}></Route>
              <Route path="/about" element={<About />}></Route>
              <Route path="/contact" element={<ContactUs />}></Route>
              {/* <Route path="/" element={}></Route> */}
              {/* <Route path="/signup" element={}></Route> */}
              <Route path="/cart" element={<Cart />}></Route>
              <Route path="/order" element={<Order />}></Route>
              <Route path="/myorders" element={<MyOrders />}></Route>

            </Routes>
            <Footer />
          </Router>
        }
      </div>

      {/* <Login/> */}
      {/* <Signup/> */}
    </>
  );
};

export default App;
