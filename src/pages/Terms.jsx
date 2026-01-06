import Navbar from '../components/navbar/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function Terms() {
  return (
    <div className="relative">
      <Navbar />
      <section className="bg-hero px-6 py-10 mt-16 min-h-screen">
        <div className="max-w-[960px] mx-auto">
          <h1 className="text-2xl font-semibold text-gray-800 mb-6">Terms & Conditions</h1>
          <p className="text-gray-600 text-sm mb-4">
            By using Into The Station, you agree to these terms and conditions.
          </p>
          <h2 className="text-lg font-medium text-gray-700 mb-2">Usage</h2>
          <p className="text-gray-600 text-sm mb-4">
            You may use our platform to write and share reflections. You are responsible for your content.
          </p>
          <h2 className="text-lg font-medium text-gray-700 mb-2">Account</h2>
          <p className="text-gray-600 text-sm mb-4">
            You must create an account to save reflections permanently. Guest mode data is stored locally.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Terms;