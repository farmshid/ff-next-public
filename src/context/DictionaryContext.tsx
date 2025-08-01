// 'use client'

// import { Lang } from '@/types/language'
// import { createContext, useContext } from 'react'

// type Dictionary = Record<string, any>

// interface DictionaryContextProps {
//   dictionary: Dictionary
//   lang: Lang
// }

// const DictionaryContext = createContext<DictionaryContextProps | null>(null)

// export const useDictionary = () => {
//   const context = useContext(DictionaryContext)
//   if (!context) throw new Error('useDictionary must be used within a DictionaryProvider')
//   return context
// }

// export const DictionaryProvider = ({
//   children,
//   dictionary,
//   lang,
// }: {
//   children: React.ReactNode
//   dictionary: Dictionary
//   lang: Lang
// }) => {
//   return (
//     <DictionaryContext.Provider value={{ dictionary, lang }}>
//       {children}
//     </DictionaryContext.Provider>
//   )
// }
