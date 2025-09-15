import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
    en: {
        translation: {
            greeting: "Hello, welcome!"
        }
    },
    fr: {
        translation: {
            greeting: "bonjour bienvenue !"
        }
    },
    hi: {
        translation: {
            greeting: "नमस्ते, स्वागत है!"
        }
    },
    ur: {
        translation: {
            greeting: "ہیلو خوش آمدید!"
        }
    },
}

// Initialize i18n
i18n.use(initReactI18next).init({
    debug: true,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
        escapeValue: false, // not needed for react as it escapes by default
    },
    resources
})

// Only add language detector on client side
if (typeof window !== 'undefined') {
    import('i18next-browser-languagedetector').then((LanguageDetector) => {
        i18n.use(LanguageDetector.default)
        // Re-initialize with detector
        i18n.init({
            debug: true,
            lng: undefined, // Let detector decide
            fallbackLng: "en",
            interpolation: {
                escapeValue: false,
            },
            resources
        })
    })
}

export default i18n