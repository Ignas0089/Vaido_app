import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    sales_name: '',
    sales_email: '',
    client_company: '',
    client_contact: '',
    client_email: '',
    intro_message: 'We are pleased to offer you the following proposal based on your requirements.',
    product_urls: ''
  });

  // Product Data State (after scraping)
  const [products, setProducts] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleScrape = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const urls = formData.product_urls.split('\n').filter(u => u.trim() !== '');
      if (urls.length === 0) {
        throw new Error('Please enter at least one URL');
      }

      // Hardcoded localhost for this environment
      const response = await axios.post('http://localhost:3000/api/parse-products', { urls });

      // Add quantity field to scraped products
      const productsWithQty = response.data.map(p => ({ ...p, quantity: 1 }));
      setProducts(productsWithQty);
      setStep(2);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to scrape products');
    } finally {
      setIsLoading(false);
    }
  };

  const handleProductChange = (index, field, value) => {
    const newProducts = [...products];
    newProducts[index][field] = value;
    setProducts(newProducts);
  };

  const removeProduct = (index) => {
    const newProducts = products.filter((_, i) => i !== index);
    setProducts(newProducts);
  };

  const handleGeneratePDF = async () => {
    setIsLoading(true);
    try {
      const payload = {
        ...formData,
        products
      };

      const response = await axios.post('http://localhost:3000/api/generate-pdf', payload, {
        responseType: 'blob'
      });

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'proposal.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();

      setStep(3);
    } catch (err) {
      console.error(err);
      setError('Failed to generate PDF');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-8 text-blue-600">B2B Proposal Generator</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* STEP 1: INPUT */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold border-b pb-2">1. Sales & Client Info</h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Sales Person Name</label>
                <input type="text" name="sales_name" value={formData.sales_name} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Sales Person Email</label>
                <input type="email" name="sales_email" value={formData.sales_email} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Client Company</label>
                <input type="text" name="client_company" value={formData.client_company} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Client Contact Name</label>
                <input type="text" name="client_contact" value={formData.client_contact} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Client Email</label>
                <input type="email" name="client_email" value={formData.client_email} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Intro Message</label>
              <textarea name="intro_message" value={formData.intro_message} onChange={handleInputChange} rows="3" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Product URLs (one per line)</label>
              <textarea
                name="product_urls"
                value={formData.product_urls}
                onChange={handleInputChange}
                rows="5"
                placeholder="https://example-shop.com/product/123"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 font-mono text-sm"
              />
            </div>

            <button
              onClick={handleScrape}
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 disabled:bg-gray-400"
            >
              {isLoading ? 'Scraping Data...' : 'Next: Review Products'}
            </button>
          </div>
        )}

        {/* STEP 2: REVIEW */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold border-b pb-2">2. Review & Edit Proposal</h2>

            <div className="space-y-4">
              {products.map((product, index) => (
                <div key={index} className="flex gap-4 border p-4 rounded bg-gray-50 items-start">
                  <img src={product.image_url} alt="Product" className="w-24 h-24 object-cover rounded" />

                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      value={product.name}
                      onChange={(e) => handleProductChange(index, 'name', e.target.value)}
                      className="block w-full font-bold border-gray-300 rounded p-1"
                    />
                    <textarea
                      value={product.description}
                      onChange={(e) => handleProductChange(index, 'description', e.target.value)}
                      rows="2"
                      className="block w-full text-sm text-gray-600 border-gray-300 rounded p-1"
                    />
                  </div>

                  <div className="w-32 space-y-2">
                    <div>
                      <label className="text-xs text-gray-500">Price (€)</label>
                      <input
                        type="number"
                        value={product.price}
                        onChange={(e) => handleProductChange(index, 'price', parseFloat(e.target.value))}
                        className="block w-full border-gray-300 rounded p-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">Qty</label>
                      <input
                        type="number"
                        value={product.quantity}
                        onChange={(e) => handleProductChange(index, 'quantity', parseInt(e.target.value))}
                        className="block w-full border-gray-300 rounded p-1"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => removeProduct(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    X
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(1)}
                className="text-gray-600 hover:text-gray-900"
              >
                Back to Input
              </button>
              <button
                onClick={handleGeneratePDF}
                disabled={isLoading}
                className="bg-green-600 text-white py-2 px-6 rounded hover:bg-green-700 disabled:bg-gray-400"
              >
                {isLoading ? 'Generating PDF...' : 'Generate PDF'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SUCCESS */}
        {step === 3 && (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="text-2xl font-bold mb-4">Proposal Generated!</h2>
            <p className="text-gray-600 mb-8">Your PDF has been downloaded automatically.</p>

            <button
              onClick={() => setStep(1)}
              className="text-blue-600 hover:underline"
            >
              Create New Proposal
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
