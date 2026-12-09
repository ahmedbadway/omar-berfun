// Client-editable settings. The client changes values here from GitHub, no other file.
// إعدادات بيغيرها العميل من GitHub، من غير ما يلمس أي ملف تاني.

export const config = {
  // رقم الواتساب اللي بتوصله الطلبات، بالصيغة الدولية أرقام بس (مثال: 96512345678)
  // WhatsApp number that receives orders, international format, digits only (e.g. 96512345678)
  // لو فاضي، زرار الطلب بيقول "مش متاح لسه" / If empty, order buttons show "not available yet"
  whatsappNumber: '', // [PLACEHOLDER]

  // اللغة اللي بيفتح بيها الموقع أول زيارة: 'ar' أو 'en'
  // Language on first visit: 'ar' or 'en'. The visitor's own choice is remembered after that.
  defaultLanguage: 'en', // [PLACEHOLDER] confirm with client

  // الوضع اللي بيفتح بيه الموقع أول زيارة: 'dark' (الشكل الأصلي) أو 'light' أو 'system' (حسب جهاز الزائر)
  // Theme on first visit: 'dark' (the original look), 'light', or 'system' (follows the visitor's device).
  // The visitor's own choice from the toggle is remembered after that.
  defaultTheme: 'dark',
}
