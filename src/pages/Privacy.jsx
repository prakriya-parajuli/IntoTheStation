import Navbar from '../components/navbar/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function Privacy() {
  return (
    <div className="relative">
      <Navbar />
      <section className="bg-hero px-6 py-10 mt-16 min-h-screen">
        <div className="max-w-[960px] mx-auto">
          <h1 className="text-2xl font-semibold text-gray-800 mb-6">Privacy Policy</h1>
          <p className="text-gray-600 text-sm mb-4">
            At Into The Station, we value your privacy. This policy outlines how we collect, use, and protect your data.
          </p>
          <h2 className="text-lg font-medium text-gray-700 mb-2">Data Collection</h2>
          <p className="text-gray-600 text-sm mb-4">
            We collect only the data necessary to provide our services, such as your email for account creation and reflections you choose to save.
          </p>
          <h2 className="text-lg font-medium text-gray-700 mb-2">Data Usage</h2>
          <p className="text-gray-600 text-sm mb-4">
            Your data is used to personalize your experience and improve our platform. We do not share your data with third parties.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Privacy;