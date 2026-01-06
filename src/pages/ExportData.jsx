import Navbar from '../components/navbar/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function ExportData() {
  const handleExport = () => {
    const stations = JSON.parse(localStorage.getItem('stations') || '[]');
    const dataStr = JSON.stringify(stations, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'stations.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative">
      <Navbar />
      <section className="bg-hero px-6 py-10 mt-16 min-h-screen">
        <div className="max-w-[960px] mx-auto">
          <h1 className="text-2xl font-semibold text-gray-800 mb-6">Export Your Data</h1>
          <p className="text-gray-600 text-sm mb-4">
            Download your reflections as a JSON file for your records.
          </p>
          <button
            onClick={handleExport}
            className="bg-[#758E4F] text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-[#657B43]"
          >
            Export Reflections
          </button>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default ExportData;