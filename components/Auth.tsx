
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowPathIcon, UserCircleIcon, EnvelopeIcon, DevicePhoneMobileIcon, KeyIcon } from './icons';

const InputField: React.FC<{ icon: React.ReactNode, type: string, placeholder: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ icon, type, placeholder, value, onChange }) => (
    <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            {icon}
        </span>
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required
            className="w-full py-2 pl-10 pr-3 border border-gray-300 rounded-md shadow-sm focus:ring-brand-green focus:border-brand-green"
        />
    </div>
);

const Auth: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState('');
    const [identifier, setIdentifier] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login, register } = useAuth();
    const { t } = useLanguage();

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsLoading(true);

        if (isLogin) {
            const success = await login(identifier, password);
            if (!success) {
                setError(t('login_failed'));
            }
        } else {
            if (!name || !email || !mobile || !password) {
                setError('All fields are required.');
                setIsLoading(false);
                return;
            }
            const success = await register({ name, email, mobile }, password);
            if (success) {
                 setSuccess(t('registration_success'));
            } else {
                setError(t('registration_failed'));
            }
        }
        setIsLoading(false);
    };

    const toggleForm = () => {
        setIsLogin(!isLogin);
        setError('');
        setSuccess('');
        // Clear all form fields to prevent confusion and accidental data submission
        setName('');
        setEmail('');
        setMobile('');
        setPassword('');
        setIdentifier('');
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex border-b border-gray-200 mb-4">
                <button onClick={() => !isLogin && toggleForm()} className={`flex-1 py-2 text-center font-semibold ${isLogin ? 'text-brand-green border-b-2 border-brand-green' : 'text-gray-500'}`}>{t('login')}</button>
                <button onClick={() => isLogin && toggleForm()} className={`flex-1 py-2 text-center font-semibold ${!isLogin ? 'text-brand-green border-b-2 border-brand-green' : 'text-gray-500'}`}>{t('register')}</button>
            </div>

            <h3 className="text-xl font-semibold text-brand-green mb-4 text-center">
                {isLogin ? t('login_prompt') : t('register_prompt')}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4">
                {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                {success && <p className="text-green-500 text-sm text-center">{success}</p>}

                {isLogin ? (
                    <>
                        <InputField icon={<EnvelopeIcon className="w-5 h-5" />} type="text" placeholder={t('email_or_mobile')} value={identifier} onChange={(e) => setIdentifier(e.target.value)} />
                        <InputField icon={<KeyIcon className="w-5 h-5" />} type="password" placeholder={t('password')} value={password} onChange={(e) => setPassword(e.target.value)} />
                    </>
                ) : (
                    <>
                        <InputField icon={<UserCircleIcon className="w-5 h-5" />} type="text" placeholder={t('name')} value={name} onChange={(e) => setName(e.target.value)} />
                        <InputField icon={<EnvelopeIcon className="w-5 h-5" />} type="email" placeholder={t('email')} value={email} onChange={(e) => setEmail(e.target.value)} />
                        <InputField icon={<DevicePhoneMobileIcon className="w-5 h-5" />} type="tel" placeholder={t('mobile_number')} value={mobile} onChange={(e) => setMobile(e.target.value)} />
                        <InputField icon={<KeyIcon className="w-5 h-5" />} type="password" placeholder={t('password')} value={password} onChange={(e) => setPassword(e.target.value)} />
                    </>
                )}

                <button type="submit" disabled={isLoading} className="w-full bg-brand-green text-white font-bold py-2 px-4 rounded-md shadow-md hover:bg-brand-light-green transition-colors duration-300 disabled:bg-gray-400 flex items-center justify-center">
                    {isLoading ? <ArrowPathIcon className="w-5 h-5 animate-spin" /> : (isLogin ? t('login') : t('register'))}
                </button>
            </form>

            <p className="text-center text-sm text-gray-600 mt-4">
                <button onClick={toggleForm} className="text-brand-green hover:underline">
                    {isLogin ? t('dont_have_account') : t('already_have_account')}
                </button>
            </p>
        </div>
    );
};

export default Auth;
