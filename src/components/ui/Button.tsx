
import React from 'react'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary'|'ghost' }
export default function Button({ variant='primary', className='', ...props}: Props){
  const base = 'inline-flex items-center justify-center gap-2 rounded-full h-12 px-6 font-bold shadow-sm active:translate-y-[1px] transition disabled:opacity-60'
  const styles = variant==='primary'
    ? 'bg-emerald-600 text-white shadow-emerald-200 hover:shadow-emerald-300'
    : 'bg-white border border-slate-200 text-slate-900'
  return <button {...props} className={`${base} ${styles} ${className}`} />
}
