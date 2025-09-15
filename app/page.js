'use client'

import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";

export default function Home() {
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  if (!mounted) {
    return <div>Loading...</div>; 
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Hello World!</h1>
      <h1 className="text-xl mb-4">{t("greeting")}</h1>

      {/* Language switcher buttons */}
      <div className="space-x-2">
        <button
          onClick={() => changeLanguage('en')}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          English
        </button>
        <button
          onClick={() => changeLanguage('fr')}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Français
        </button>
        <button
          onClick={() => changeLanguage('hi')}
          className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
        >
          हिंदी
        </button>
        <button
          onClick={() => changeLanguage('ur')}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
        >
          اردو
        </button>
      </div>
    </div>
  );
}