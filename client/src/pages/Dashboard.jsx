import React, { useState, useEffect } from 'react';
import { FileText, Plus, Search, Trash2, Globe, Wand2, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [proposals, setProposals] = useState([]);
  const [clientName, setClientName] = useState('');
  const [clientUrl, setClientUrl] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    fetchProposals();
  }, []);

  const fetchProposals = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/proposals');
      const data = await response.json();
      setProposals(data);
    } catch (error) {
      console.error('Klaida gaunant pasiūlymus:', error);
    }
  };

  const handleAnalyze = async () => {
    if (!clientUrl) return;

    setAnalyzing(true);
    try {
      const response = await fetch('http://localhost:3000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: clientUrl }),
      });

      const data = await response.json();
      if (data.draft) {
        setContent(data.draft);
      } else {
        alert('Nepavyko išanalizuoti svetainės. Bandykite dar kartą.');
      }
    } catch (error) {
      console.error('Analizės klaida:', error);
      alert('Įvyko klaida analizuojant svetainę.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/proposals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ clientName, content }),
      });

      if (response.ok) {
        setClientName('');
        setClientUrl('');
        setContent('');
        fetchProposals();
      }
    } catch (error) {
      console.error('Klaida kuriant pasiūlymą:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">
                Vaido Pasiūlymai
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
                VP
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">

          {/* Main Content - Proposal List */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-900">Mano Pasiūlymai</h1>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Ieškoti..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {proposals.length === 0 ? (
                <div className="p-12 text-center text-gray-500">
                  <FileText className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                  <p className="text-lg font-medium">Nėra sukurtų pasiūlymų</p>
                  <p className="text-sm">Sukurkite savo pirmąjį pasiūlymą užpildydami formą.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {proposals.map((proposal) => (
                    <div key={proposal.id} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">{proposal.clientName}</h3>
                          <p className="text-gray-500 text-sm line-clamp-2 whitespace-pre-line">{proposal.content}</p>
                          <p className="text-xs text-gray-400 mt-2">Sukurta: {new Date(proposal.createdAt).toLocaleDateString('lt-LT')}</p>
                        </div>
                        <button className="text-gray-400 hover:text-red-500 transition-colors p-2">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar - New Proposal Form */}
          <div className="w-full md:w-96">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Naujas Pasiūlymas
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Kliento Vardas
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Įveskite kliento vardą"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Svetainės nuoroda (URL)
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        value={clientUrl}
                        onChange={(e) => setClientUrl(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="pvz. google.com"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAnalyze}
                      disabled={analyzing || !clientUrl}
                      className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-3 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
                      title="Analizuoti svetainę"
                    >
                      {analyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                      <span className="hidden sm:inline">Generuoti</span>
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Įveskite URL ir paspauskite "Generuoti", kad automatiškai sukurtumėte tekstą.</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pasiūlymo Tekstas
                  </label>
                  <textarea
                    required
                    rows={8}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    placeholder="Pasiūlymo tekstas atsiras čia..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? 'Kuriama...' : 'Išsaugoti Pasiūlymą'}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;
