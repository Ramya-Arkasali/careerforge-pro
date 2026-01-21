import Navbar from "../components/navbar";
import Footer from "../components/Footer";
const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#070D18]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;