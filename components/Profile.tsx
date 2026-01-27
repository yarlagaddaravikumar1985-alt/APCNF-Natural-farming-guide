
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { UserCircleIcon, EnvelopeIcon, DevicePhoneMobileIcon, ArrowRightOnRectangleIcon } from './icons';

const Profile: React.FC = () => {
    const { user, logout } = useAuth();
    const { t } = useLanguage();

    if (!user) {
        return null; 
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
                <UserCircleIcon className="w-12 h-12 text-brand-green mr-4" />
                <div>
                    <h3 className="text-xl font-bold text-brand-green">{t('welcome_user')}, {user.name}!</h3>
                    <p className="text-gray-600">{t('user_profile')}</p>
                </div>
            </div>

            <div className="space-y-3 text-gray-700">
                <div className="flex items-center">
                    <EnvelopeIcon className="w-5 h-5 mr-3 text-gray-400" />
                    <span>{user.email}</span>
                </div>
                <div className="flex items-center">
                    <DevicePhoneMobileIcon className="w-5 h-5 mr-3 text-gray-400" />
                    <span>{user.mobile}</span>
                </div>
            </div>

            <button
                onClick={logout}
                className="mt-6 w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
                <ArrowRightOnRectangleIcon className="w-5 h-5 mr-2" />
                {t('logout_button')}
            </button>
        </div>
    );
};

export default Profile;
