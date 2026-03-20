import { useGlobalContext } from '../context/GlobalContext';

const Footer = () => {
    const { t } = useGlobalContext();
    return (
        <footer className="bg-white dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800 py-12 my-container relative z-10 transition-colors duration-300">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
                <div className="text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                        <div className="w-8 h-8 bg-accent-orange rounded-full flex items-center justify-center text-white font-bold text-sm">
                            M
                        </div>
                        <span className="font-bold text-xl text-gray-900 dark:text-white">{t('welcomeTitle')}</span>
                    </div>
                    <p className="text-sm text-secondary-gray dark:text-gray-400">
                        {t('footerTagline')}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                        {t('footerLocation')}
                    </p>
                </div>

                <div className="flex space-x-8 text-sm text-secondary-gray dark:text-gray-400 font-medium">
                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="hover:text-accent-orange transition-colors mr-[0.6vw]"
                    >
                        {t('contact')}
                    </a>
                </div>
            </div>

            <div className="mt-12 text-center text-xs text-gray-400 dark:text-gray-500 border-t border-gray-100 dark:border-slate-800 pt-8">
                © 2026 MetroMate. {t('rightsReserved')}
            </div>
        </footer>
    );
};

export default Footer;
