// components/layout/SupportPhoneBox.tsx

import { Phone } from "lucide-react"
type props ={
location:'mobile'| 'desktop'
className?: string
}

export function SupportPhoneBox({location,className}:props) {
    if(location=='mobile'){
        return(
 <div className={`flex items-center gap-2 text-xs ${className}`}>
              <Phone size={14} />
              021-12345678
            </div>
        )
    }
  return (
  <div className={`flex items-center gap-2 text-xs ${className}`}>
              <Phone size={14} />
              021-0291211212121
            </div>
   
  )
}
