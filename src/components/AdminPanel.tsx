import { useState, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { 
  ShoppingBag, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Download, 
  Check, 
  X, 
  Search, 
  Filter,
  ArrowBigLeftDash,
  ExternalLink,
  Trash2,
  Lock,
  LogOut,
  KeyRound,
  AlertCircle
} from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { db, Order } from '../lib/db';
import { cn } from '../lib/utils';
import { SERVICES } from '../types';

export default function AdminPanel() {
  const orders = useLiveQuery(() => db.orders.orderBy('createdAt').reverse().toArray());
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  
  // Auth states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Password change states
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [changeError, setChangeError] = useState('');

  useEffect(() => {
    // Check if user session exists in sessionStorage
    const session = sessionStorage.getItem('admin_session');
    if (session === 'active') {
      setIsAuthenticated(true);
    }
    
    // Initialize default password if not set
    const initDb = async () => {
      const storedPass = await db.settings.get('admin_password');
      if (!storedPass) {
        await db.settings.put({ key: 'admin_password', value: 'admin123' });
      }
    };
    initDb();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const storedPass = await db.settings.get('admin_password');
    if (passwordInput === storedPass?.value) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_session', 'active');
      setAuthError('');
      setPasswordInput('');
    } else {
      setAuthError('Invalid password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_session');
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 4) {
      setChangeError('Password must be at least 4 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setChangeError('Passwords do not match');
      return;
    }

    await db.settings.put({ key: 'admin_password', value: newPassword });
    setIsChangingPassword(false);
    setNewPassword('');
    setConfirmPassword('');
    setChangeError('');
    alert('Password changed successfully!');
  };

  const stats = {
    total: orders?.length || 0,
    pending: orders?.filter(o => o.status === 'Pending').length || 0,
    completed: orders?.filter(o => o.status === 'Completed').length || 0,
    cancelled: orders?.filter(o => o.status === 'Cancelled').length || 0,
  };

  const filteredOrders = orders?.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          order.whatsappNumber.includes(searchTerm);
    const matchesFilter = statusFilter === 'All' || order.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const handleDownload = (order: Order) => {
    if (!order.file || !order.fileName) return;
    const url = URL.createObjectURL(order.file);
    const a = document.createElement('a');
    a.href = url;
    a.download = order.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const sendWhatsAppMessage = (phone: string, message: string) => {
    // Basic normalization: remove non-digits and handle Bangladesh prefix
    let cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '88' + cleanPhone;
    } else if (!cleanPhone.startsWith('88')) {
      cleanPhone = '88' + cleanPhone;
    }
    
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const updateStatus = async (id: number | undefined, status: 'Completed' | 'Cancelled') => {
    if (!id) return;
    const order = await db.orders.get(id);
    if (!order) return;

    await db.orders.update(id, { status });

    const message = status === 'Completed' 
      ? "Hello! Your order at Aprbo Digital Studio is ready for pickup. Thank you!"
      : "We are sorry. Your order at Aprbo Digital Studio has been cancelled. For help, contact us at 01788817085.";

    sendWhatsAppMessage(order.whatsappNumber, message);
  };

  const deleteOrder = async (id: number | undefined) => {
    if (id && confirm('Are you sure you want to delete this order?')) {
      await db.orders.delete(id);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 w-full max-w-md"
        >
          <div className="w-16 h-16 bg-teal-light rounded-2xl flex items-center justify-center mx-auto mb-6 text-teal-primary">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-center mb-2">Admin Login</h2>
          <p className="text-gray-500 text-center mb-8">Enter password to access dashboard</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 ml-1">Password</label>
              <input 
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                autoFocus
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-primary focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            
            {authError && (
              <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                <AlertCircle className="w-4 h-4" />
                {authError}
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-teal-primary hover:bg-teal-dark text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-teal-primary/20"
            >
              Access Dashboard
            </button>
            <p className="text-center text-xs text-gray-400 mt-4 italic">Default password: admin123</p>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Change Password Modal */}
      <AnimatePresence>
        {isChangingPassword && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-teal-dark/20 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-sm border border-gray-100"
            >
              <h3 className="text-xl font-bold mb-4">Change Admin Password</h3>
              <form onSubmit={handleChangePassword} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">New Password</label>
                  <input 
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-teal-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Confirm Password</label>
                  <input 
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-teal-primary"
                  />
                </div>
                
                {changeError && (
                  <p className="text-red-500 text-sm">{changeError}</p>
                )}

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setIsChangingPassword(false)}
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-teal-primary text-white font-bold py-3 rounded-xl hover:bg-teal-dark transition-colors"
                  >
                    Save
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <div className="bg-teal-light text-teal-primary text-[10px] uppercase tracking-tighter px-2 py-0.5 rounded-full font-bold">Secure</div>
          </div>
          <p className="text-gray-500">Manage orders and studio stats</p>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsChangingPassword(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <KeyRound className="w-4 h-4" />
            Password
          </button>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-red-600 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      <div className="mb-6 flex flex-col md:flex-row items-center gap-4">
        <div className="flex-grow flex items-center gap-3 w-full">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text"
              placeholder="Search by name/phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-primary focus:border-transparent outline-none w-full shadow-sm"
            />
          </div>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-primary focus:border-transparent outline-none bg-white font-medium text-sm shadow-sm"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Orders', value: stats.total, icon: <ShoppingBag />, color: 'bg-blue-500' },
          { label: 'Pending', value: stats.pending, icon: <Clock />, color: 'bg-yellow-500' },
          { label: 'Completed', value: stats.completed, icon: <CheckCircle />, color: 'bg-teal-primary' },
          { label: 'Cancelled', value: stats.cancelled, icon: <XCircle />, color: 'bg-red-500' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4"
          >
            <div className={cn("p-3 rounded-xl text-white", stat.color)}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-bottom border-gray-100">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Customer</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Order Details</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">WhatsApp</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Status</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <AnimatePresence>
                {filteredOrders?.map((order) => (
                  <motion.tr 
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900">{order.customerName}</div>
                      <div className="text-xs text-gray-400">{format(order.createdAt, 'MMM d, h:mm a')}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-teal-dark bg-teal-light px-2 py-0.5 rounded-md">
                          {SERVICES.find(s => s.id === order.serviceType)?.name}
                        </span>
                        <span className="text-sm text-gray-500">x{order.quantity}</span>
                      </div>
                      {order.instructions && (
                        <div className="text-xs text-gray-400 mt-1 italic truncate max-w-[200px]">
                          "{order.instructions}"
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <a 
                        href={`https://wa.me/88${order.whatsappNumber.replace(/\D/g, '')}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-gray-700 flex items-center gap-2 hover:text-teal-primary transition-colors"
                      >
                        {order.whatsappNumber}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-bold",
                        order.status === 'Pending' && "bg-yellow-100 text-yellow-700",
                        order.status === 'Completed' && "bg-teal-light text-teal-dark",
                        order.status === 'Cancelled' && "bg-red-100 text-red-700",
                      )}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleDownload(order)}
                          title="Download File"
                          className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        
                        {order.status === 'Pending' && (
                          <>
                            <button 
                              onClick={() => updateStatus(order.id, 'Completed')}
                              title="Mark as Done"
                              className="p-2 text-gray-400 hover:text-teal-primary hover:bg-teal-light rounded-lg transition-all"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => updateStatus(order.id, 'Cancelled')}
                              title="Cancel Order"
                              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        )}

                        <button 
                          onClick={() => deleteOrder(order.id)}
                          title="Delete Order"
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-100 rounded-lg transition-all ml-auto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        
        {(!filteredOrders || filteredOrders.length === 0) && (
          <div className="p-12 text-center text-gray-400">
            No orders found.
          </div>
        )}
      </div>
    </div>
  );
}
