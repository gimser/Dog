import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Edit, Trash2, Package, FileText, ShoppingCart, BarChart3, Settings, LogOut, Users, MessageSquare } from 'lucide-react';
import { PRODUCTS, ARTICLES } from '../data';
import { useAppContext } from '../AppContext';

const Admin = () => {
  const { t } = useTranslation();
  const { language, logout } = useAppContext();
  const [activeTab, setActiveTab] = useState('products');

  const stats = [
    { label: language === 'ar' ? 'إجمالي المبيعات' : 'Total Sales', value: '12,450 DH', icon: BarChart3, color: 'text-emerald-600' },
    { label: language === 'ar' ? 'الطلبات النشطة' : 'Active Orders', value: '24', icon: ShoppingCart, color: 'text-blue-600' },
    { label: language === 'ar' ? 'إجمالي المنتجات' : 'Total Products', value: PRODUCTS.length.toString(), icon: Package, color: 'text-orange-600' },
    { label: language === 'ar' ? 'المقالات المنشورة' : 'Articles', value: ARTICLES.length.toString(), icon: FileText, color: 'text-purple-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-2">
          <div className="flex items-center justify-between mb-8 px-4">
            <h2 className="text-2xl font-serif italic font-bold text-stone-800">{t('nav.admin')}</h2>
            <button 
              onClick={logout}
              className="p-2 text-stone-400 hover:text-red-500 transition-colors"
              title={language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
          {[
            { id: 'products', label: language === 'ar' ? 'المنتجات' : 'Products', icon: Package },
            { id: 'orders', label: language === 'ar' ? 'الطلبات' : 'Orders', icon: ShoppingCart },
            { id: 'articles', label: language === 'ar' ? 'المقالات' : 'Articles', icon: FileText },
            { id: 'users', label: language === 'ar' ? 'المستخدمين' : 'Users', icon: Users },
            { id: 'messages', label: language === 'ar' ? 'الرسائل' : 'Messages', icon: MessageSquare },
            { id: 'settings', label: language === 'ar' ? 'الإعدادات' : 'Settings', icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'text-stone-600 hover:bg-orange-50'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              {tab.label}
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-12">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-2xl bg-stone-50 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
                <p className="text-stone-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
                <h3 className="text-2xl font-bold text-stone-800 mt-1">{stat.value}</h3>
              </div>
            ))}
          </div>

          {/* Content Area */}
          <div className="bg-white rounded-[3rem] border border-stone-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-stone-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-stone-800">
                {activeTab === 'products' ? (language === 'ar' ? 'إدارة المنتجات' : 'Product Management') : 
                 activeTab === 'orders' ? (language === 'ar' ? 'إدارة الطلبات' : 'Order Management') :
                 activeTab === 'articles' ? (language === 'ar' ? 'إدارة المقالات' : 'Article Management') :
                 activeTab === 'users' ? (language === 'ar' ? 'إدارة المستخدمين' : 'User Management') :
                 activeTab === 'messages' ? (language === 'ar' ? 'الرسائل والتعليقات' : 'Messages & Comments') :
                 (language === 'ar' ? 'إعدادات المتجر' : 'Store Settings')}
              </h3>
              {['products', 'articles'].includes(activeTab) && (
                <button className="bg-orange-600 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-orange-700 transition-colors text-sm">
                  <Plus className="h-4 w-4" />
                  {language === 'ar' ? 'إضافة جديد' : 'Add New'}
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              {activeTab === 'products' && (
                <table className="w-full text-left rtl:text-right">
                  <thead className="bg-stone-50 text-stone-500 text-xs uppercase font-bold">
                    <tr>
                      <th className="px-8 py-4">{language === 'ar' ? 'المنتج' : 'Product'}</th>
                      <th className="px-8 py-4">{language === 'ar' ? 'السعر' : 'Price'}</th>
                      <th className="px-8 py-4">{language === 'ar' ? 'المخزون' : 'Stock'}</th>
                      <th className="px-8 py-4">{language === 'ar' ? 'الإجراءات' : 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {PRODUCTS.map((product) => (
                      <tr key={product.id} className="hover:bg-stone-50 transition-colors">
                        <td className="px-8 py-4">
                          <div className="flex items-center gap-4">
                            <img src={product.image} alt="" className="w-12 h-12 rounded-xl object-cover" />
                            <span className="font-bold text-stone-800">{language === 'ar' ? product.name : product.name_fr}</span>
                          </div>
                        </td>
                        <td className="px-8 py-4 font-medium">{product.price} DH</td>
                        <td className="px-8 py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                            product.stock > 10 ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                          }`}>
                            {product.stock} {language === 'ar' ? 'متوفر' : 'In Stock'}
                          </span>
                        </td>
                        <td className="px-8 py-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 text-stone-400 hover:text-orange-600 transition-colors"><Edit className="h-4 w-4" /></button>
                            <button className="p-2 text-stone-400 hover:text-red-500 transition-colors"><Trash2 className="h-4 w-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              
              {['orders', 'users', 'messages'].includes(activeTab) && (
                <div className="p-20 text-center text-stone-400">
                  {activeTab === 'orders' ? <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-20" /> :
                   activeTab === 'users' ? <Users className="h-12 w-12 mx-auto mb-4 opacity-20" /> :
                   <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-20" />}
                  <p>{language === 'ar' ? 'لا توجد بيانات حالياً' : 'No data available yet'}</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Admin;
