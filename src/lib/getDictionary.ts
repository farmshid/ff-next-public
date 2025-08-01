// import { Lang } from "@/types/language"


// export const getDictionary = async (locale: Lang) => {
//   try {
//     const dict = await import(`../i18n/${locale}.json`)
//     return dict.default
//   } catch (error) {
//     console.warn(`translation file for "${locale}" not found, falling back to "fa".`)
//     const fallback = await import(`../../messages/fa.json`)
//     return fallback.default
//   }
// }
