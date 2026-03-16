import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Lock, Dog, AlertCircle } from 'lucide-react';
import { useAppContext } from '../AppContext';

const Login = () => {
  const { t } = useTranslation();
  const { login, language } = useAppContext();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      navigate('/admin');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-[3rem] shadow-xl border border-orange-100 p-10">
        <div className="text-center mb-10">
          <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Dog className="h-10 w-10 text-orange-600" />
          </div>
          <h1 className="text-2xl font-bold text-stone-800">
            {language === 'ar' ? 'دخول الإدارة' : 'Admin Login'}
          </h1>
          <p className="text-stone-500 text-sm mt-2">
            {language === 'ar' ? 'يرجى إدخال كلمة المرور للوصول' : 'Please enter password to access'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400" />
              <input
                type="password"
                placeholder={language === 'ar' ? 'كلمة المرور' : 'Password'}
                className={`w-full pl-12 pr-4 py-4 rounded-2xl border ${
                  error ? 'border-red-500 focus:ring-red-500' : 'border-stone-200 focus:ring-orange-500'
                } focus:outline-none focus:ring-2`}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
              />
            </div>
            {error && (
              <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                <AlertCircle className="h-4 w-4" />
                <span>{language === 'ar' ? 'كلمة المرور غير صحيحة' : 'Incorrect password'}</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 text-white py-4 rounded-2xl font-bold hover:bg-orange-700 transition-all transform active:scale-95"
          >
            {language === 'ar' ? 'دخول' : 'Login'}
          </button>
        </form>
        
        <p className="text-center text-stone-400 text-xs mt-8">
          {language === 'ar' ? 'تلميح: admin123' : 'Hint: admin123'}
        </p>
      </div>
    </div>
  );
};

export default Login;
