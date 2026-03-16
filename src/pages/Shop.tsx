import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Filter, LayoutGrid, List, Dog } from 'lucide-react';
import { PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';
import { useAppContext } from '../AppContext';

const Shop = () => {
  const { t } = useTranslation();
  const { language } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: language === 'ar' ? 'الكل' : 'All' },
    { id: 'food', name: t('categories.food') },
    { id: 'toys', name: t('categories.toys') },
    { id: 'accessories', name: t('categories.accessories') },
    { id: 'training', name: t('categories.training') },
    { id: 'health', name: t('categories.health') },
    { id: 'sleep', name: t('categories.sleep') },
  ];

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesSearch = (language === 'ar' ? product.name : product.name_fr).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-serif italic font-bold text-stone-800 mb-2">{t('nav.shop')}</h1>
          <p className="text-stone-500">{language === 'ar' ? `تم العثور على ${filteredProducts.length} منتج` : `${filteredProducts.length} products found`}</p>
        </div>
        
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400" />
          <input
            type="text"
            placeholder={language === 'ar' ? 'ابحث عن منتج...' : 'Search products...'}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-8">
          <div>
            <h3 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
              <Filter className="h-5 w-5 text-orange-600" />
              {language === 'ar' ? 'التصنيفات' : 'Categories'}
            </h3>
            <div className="flex flex-wrap lg:flex-col gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all text-left ${
                    selectedCategory === cat.id
                      ? 'bg-orange-600 text-white shadow-md'
                      : 'bg-white text-stone-600 hover:bg-orange-50'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
          
          <div className="bg-stone-100 p-6 rounded-3xl">
            <h4 className="font-bold text-stone-800 mb-4">{language === 'ar' ? 'نصيحة التسوق' : 'Shopping Tip'}</h4>
            <p className="text-xs text-stone-500 leading-relaxed">
              {language === 'ar' 
                ? 'تأكد من اختيار المقاس المناسب لكلبك عند شراء الأطواق والملابس. راجع دليل المقاسات في وصف المنتج.'
                : 'Make sure to choose the right size for your dog when buying collars and clothes. Check the size guide in the product description.'}
            </p>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-stone-50 rounded-[3rem]">
              <Dog className="h-16 w-16 text-stone-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-stone-800 mb-2">
                {language === 'ar' ? 'لا توجد نتائج' : 'No results found'}
              </h3>
              <p className="text-stone-500">
                {language === 'ar' ? 'حاول تغيير معايير البحث أو التصنيف.' : 'Try changing your search or category filters.'}
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
