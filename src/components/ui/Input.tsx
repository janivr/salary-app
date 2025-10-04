
import React from 'react'
type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string; hintId?: string }
export default function Input({ label, hintId, className='', ...props}: Props){
  return (
    <div>
      {label && <label htmlFor={props.id} className="block text-sm font-semibold mb-1">{label}</label>}
      <input {...props} className={`w-full h-12 rounded-xl border border-slate-200 px-4 text-[15px] outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 bg-white ${className}`} />
      {hintId && <div id={hintId} className="mt-1 text-xs text-slate-500" />}
    </div>
  )
}
