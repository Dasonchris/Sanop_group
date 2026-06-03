import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Organics from './pages/Organics.jsx';
import Beauty from './pages/Beauty.jsx';
import Living from './pages/Living.jsx';
import News from './pages/News.jsx';
import Shop from './pages/Shop.jsx';
import Team from './pages/Team.jsx';
import Science from './pages/Science.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import RequireAuth from './components/RequireAuth.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/organics" element={<Organics />} />
        <Route path="/beauty" element={<Beauty />} />
        <Route path="/living" element={<Living />} />
        <Route path="/news" element={<News />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/team" element={<Team />} />
        <Route path="/science" element={<Science />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <RequireAuth>
              <AdminDashboard />
            </RequireAuth>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
