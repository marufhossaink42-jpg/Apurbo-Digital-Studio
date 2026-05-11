import React, { useState } from 'react';
import { Upload, CheckCircle2, ChevronRight, FileText, ImageIcon, Monitor, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../lib/db';
import { SERVICES } from '../types';
import { cn } from '../lib/utils';

export default function CustomerPortal() {
  const [formData, setFormData] = useState({
    customerName: '',
    whatsappNumber: '',
    serviceType: SERVICES[0].id,
    quantity: 1,
    instructions: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 200 * 1024 * 1024) {
        setError('File size exceeds 200MB limit.');
        setFile(null);
      } else {
        setError(null);
        setFile(selectedFile);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please upload a document.');
      return;
    }

    setIsSubmitting(true);
    try {
      await db.orders.add({
        ...formData,
        quantity: Number(formData.quantity),
        file: file,
        fileName: file.name,
        status: 'Pending',
        createdAt: Date.now(),
      });
      setIsSuccess(true);
      setFormData({
        customerName: '',
        whatsappNumber: '',
        serviceType: SERVICES[0].id,
        quantity: 1,
        instructions: '',
      });
      setFile(null);
    } catch (err) {
      console.error(err);
      setError('Failed to submit order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-3xl shadow-xl border border-teal-light"
        >
          <div className="w-20 h-20 bg-teal-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-teal-primary" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Order Received!</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Thank you for your order. We will process it as soon as possible.
            <br />
            <span className="font-semibold text-teal-dark mt-2 block">
              You will receive a WhatsApp message when your order is ready or cancelled.
            </span>
          </p>
          <button 
            onClick={() => setIsSuccess(false)}
            className="w-full bg-teal-primary hover:bg-teal-dark text-white font-semibold py-4 rounded-xl transition-all shadow-lg shadow-teal-primary/20"
          >
            Place Another Order
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 -mt-12 md:-mt-20">
      {/* Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {SERVICES.map((service, index) => {
          const Icon = service.id === 'photocopy' ? FileText : service.id === 'photo-print' ? ImageIcon : Monitor;
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-teal-primary/50 transition-all group"
            >
              <div className="w-14 h-14 bg-teal-light rounded-2xl flex items-center justify-center mb-6 text-teal-primary group-hover:bg-teal-primary group-hover:text-white transition-all">
                <Icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2">{service.name}</h3>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed">{service.description}</p>
              <div className="flex items-end justify-between mt-auto">
                <div>
                  <span className="text-2xl font-bold text-teal-dark">{service.price}</span>
                  <span className="text-gray-400 text-xs ml-1">/ {service.unit}</span>
                </div>
                <div className="text-teal-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Order Form */}
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="bg-teal-primary py-6 px-8 text-white">
            <h2 className="text-2xl font-bold">New Order Online</h2>
            <p className="text-teal-light text-sm">Send us your documents and we'll handle the rest.</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 ml-1">Full Name</label>
                <input
                  required
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-primary focus:border-transparent outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 ml-1">WhatsApp Number</label>
                <input
                  required
                  type="tel"
                  name="whatsappNumber"
                  value={formData.whatsappNumber}
                  onChange={handleInputChange}
                  placeholder="01xxxxxxxxx"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-primary focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 ml-1">Select Service</label>
                <select
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-primary focus:border-transparent outline-none bg-white transition-all"
                >
                  {SERVICES.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.price})</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 ml-1">Quantity</label>
                <input
                  required
                  type="number"
                  name="quantity"
                  min="1"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-primary focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 ml-1">Special Instructions (Optional)</label>
              <textarea
                name="instructions"
                value={formData.instructions}
                onChange={handleInputChange}
                rows={3}
                placeholder="Ex: Color print, A4 size, 2 sets..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-primary focus:border-transparent outline-none transition-all resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 ml-1">Document Upload</label>
              <div className={cn(
                "relative group cursor-pointer border-2 border-dashed rounded-2xl p-8 text-center transition-all",
                file ? "border-teal-primary bg-teal-light/30" : "border-gray-200 hover:border-teal-primary/50 hover:bg-gray-50"
              )}>
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.png,.jpeg,.docx"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="flex flex-col items-center">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-all",
                    file ? "bg-teal-primary text-white" : "bg-gray-100 text-gray-400 group-hover:text-teal-primary"
                  )}>
                    <Upload className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {file ? file.name : "Click to upload or drag and drop"}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    PDF, JPG, PNG, DOCX (Max 200MB)
                  </p>
                </div>
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm"
              >
                <AlertCircle className="w-4 h-4" />
                {error}
              </motion.div>
            )}

            <button
              disabled={isSubmitting}
              type="submit"
              className="w-full bg-teal-primary hover:bg-teal-dark disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-teal-primary/20 flex items-center justify-center gap-2"
            >
              {isSubmitting ? "Submitting..." : "Submit Order"}
            </button>
          </form>
        </div>
      </div>

      <div className="mt-12 text-center text-gray-400 flex items-center justify-center gap-2 text-xs uppercase tracking-widest">
        <Monitor className="w-3 h-3" />
        Order status updates via WhatsApp automatically
      </div>
    </div>
  );
}
