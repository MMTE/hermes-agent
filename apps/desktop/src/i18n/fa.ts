import { defineLocale } from './define-locale'

// فارسی base catalog — deliberately partial: the redesigned shell's Farsi
// lives in ./redesign/fa.ts; untranslated base sections fall back to English
// via defineLocale's merge. The keys here are the base-only strings users
// hit on a deployed webapp (chat error cards first).

export const fa = defineLocale({
  assistant: {
    thread: {
      errorCodes: {
        auth: {
          title: provider => `${provider} کلید API شما را رد کرد`,
          body: () => 'کلید ذخیره‌شده نامعتبر است یا باطل شده. آن را به‌روز کنید و پیامتان را دوباره بفرستید.'
        },
        auth_permanent: {
          title: provider => `${provider} کلید API شما را رد کرد`,
          body: () => 'کلید ذخیره‌شده نامعتبر است یا باطل شده. آن را به‌روز کنید و پیامتان را دوباره بفرستید.'
        }
      }
    }
  }
})
