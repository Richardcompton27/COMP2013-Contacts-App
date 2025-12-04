import "./App.css";
import ContactsApp from "./Components/ContactsApp";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./Components/HomePage";
import RegisterPage from "./Components/RegisterPage";
import PageNotFound from "./Components/PageNotFound";
import LoginPage from "./components/LoginPage";

function App() {
  return (
    <Router>
      <Routes>
      <Route path="/" element={<HomePage />} /> 
      <Route path="/register" element={<RegisterPage />} /> 
      <Route path="/login" element={<LoginPage />} /> 
      <Route path="/contacts" element={<ContactsApp/>} /> 
      <Route path="/*" element={<PageNotFound />} /> 
      </Routes>
    </Router>
    /*<>
      <ContactsApp />
    </>*/
  );
}

export default App;
//DB_URI = "mongodb+srv://admin:database@comp10212025march.qtmuq.mongodb.net/products?appName=Comp10212025march"