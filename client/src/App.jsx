import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './pages/Header'; // Note: Header is currently in pages folder
import Footer from './components/Footer';
import Home from './pages/Home';
import Contact from './pages/Contact';
import AboutPage from './pages/AboutPage';
import './App.css'; // Ensure CSS is imported if needed, usually global or Index.css covers it
import Menus from './pages/Menus';
import MenuDetails from './pages/MenuDetails';
import ReservationPage from './pages/ReservationPage';
import Team from './pages/Team';
import NotFound from './pages/NotFound';
import FAQsPage from './pages/FAQsPage';
import Gallery from './pages/Gallery';
import BlogDetail from './pages/BlogDetail';
import BlogPage from './pages/BlogPage';
import Recipe from './pages/Recipe';
import Archives from './pages/Archives';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/menus" element={<Menus />} />
          <Route path="/menu-detail" element={<MenuDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/reservation" element={<ReservationPage />} />
          <Route path="/team" element={<Team />} />
          <Route path="/faqs" element={<FAQsPage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/404-error" element={<NotFound />} />
          <Route path="/catagory/recipes" element={<Recipe />} />
          <Route path="/catagory/brewing" element={<Recipe />} />
          <Route path="/archives" element={<Archives />} />
          <Route path="*" element={<NotFound />} />
          {/* Add other routes as needed */}
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
