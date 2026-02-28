import React, { useState } from 'react';
import { UploadArea } from './components/UploadArea';
import { MockupViewer } from './components/MockupViewer';
import { fileToBase64 } from './utils/file';
import { generateMockup, editMockup } from './services/gemini';
import { Shirt, Coffee, ShoppingBag, Image as ImageIcon, Wand2, LayoutTemplate } from 'lucide-react';

const PRODUCTS = [
  { id: 't-shirt', name: 'T-Shirt', icon: Shirt, prompt: 'A folded or hanging t-shirt' },
  { id: 'hoodie', name: 'Hoodie', icon: Shirt, prompt: 'A cozy hoodie' },
  { id: 'mug', name: 'Coffee Mug', icon: Coffee, prompt: 'A ceramic coffee mug on a table' },
  { id: 'tote', name: 'Tote Bag', icon: ShoppingBag, prompt: 'A canvas tote bag' },
  { id: 'cap', name: 'Baseball Cap', icon: LayoutTemplate, prompt: 'A baseball cap' },
];

export default function App() {
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [customPrompt, setCustomPrompt] = useState('');
  
  const [mockupUrl, setMockupUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (file: File) => {
    setLogoFile(file);
    try {
      const dataUrl = await fileToBase64(file);
      setLogoDataUrl(dataUrl);
      setError(null);
    } catch (err) {
      setError('Failed to read the uploaded image.');
    }
  };

  const handleClearLogo = () => {
    setLogoFile(null);
    setLogoDataUrl(null);
  };

  const handleGenerate = async () => {
    if (!logoDataUrl || !logoFile) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      const resultUrl = await generateMockup(
        logoDataUrl,
        logoFile.type,
        selectedProduct.prompt,
        customPrompt
      );
      setMockupUrl(resultUrl);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to generate mockup. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEdit = async (editPrompt: string) => {
    if (!mockupUrl) return;
    
    setIsEditing(true);
    setError(null);
    
    try {
      const resultUrl = await editMockup(mockupUrl, editPrompt);
      setMockupUrl(resultUrl);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to apply edits. Please try again.');
    } finally {
      setIsEditing(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Wand2 className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-semibold tracking-tight">MerchMagic AI</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar - Controls */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
              <h2 className="text-base font-semibold mb-4">1. Upload Logo</h2>
              <UploadArea 
                onUpload={handleUpload} 
                currentLogo={logoDataUrl} 
                onClear={handleClearLogo} 
              />
            </div>

            <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
              <h2 className="text-base font-semibold mb-4">2. Select Product</h2>
              <div className="grid grid-cols-2 gap-3">
                {PRODUCTS.map((product) => {
                  const Icon = product.icon;
                  const isSelected = selectedProduct.id === product.id;
                  return (
                    <button
                      key={product.id}
                      onClick={() => setSelectedProduct(product)}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                        isSelected 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-600' 
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50'
                      }`}
                    >
                      <Icon className={`w-6 h-6 mb-2 ${isSelected ? 'text-indigo-600' : 'text-zinc-400'}`} />
                      <span className="text-sm font-medium">{product.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
              <h2 className="text-base font-semibold mb-4">3. Custom Instructions (Optional)</h2>
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="e.g., 'On a wooden table with natural sunlight' or 'Worn by a model in a studio'"
                className="w-full h-24 bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!logoDataUrl || isGenerating}
              className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-medium shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>Generating...</>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  Generate Mockup
                </>
              )}
            </button>

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm">
                {error}
              </div>
            )}
          </div>

          {/* Right Area - Preview */}
          <div className="lg:col-span-8 flex flex-col min-h-[600px]">
            <MockupViewer 
              mockupUrl={mockupUrl} 
              isGenerating={isGenerating} 
              onEdit={handleEdit}
              isEditing={isEditing}
            />
          </div>

        </div>
      </main>
    </div>
  );
}
