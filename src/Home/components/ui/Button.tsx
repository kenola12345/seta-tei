import React, { FC, HTMLAttributes } from 'react'

interface ButtonProps extends HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
}

// 常に <Link> の中で使われるため、<button> ではなく <span> にする(<a> の中の <button> は入れ子の違反: WCAG 4.1.2)
const Button: FC<ButtonProps> = ({ children,  ...props }) => {

  
  return (

      <span {...props} className={('font-semibold hover:scale-105 grid place-content-center relative duration-500 ') + props.className}>
        
        <span className='relative w-fit items-center justify-center gap-2 flex'>
        {children}
        <img className='absolute bottom-[-5px] left-[-35px]' src='/images/underline-curve.png' alt=''/>
        </span>
        
        
      </span>
 

  )
}

export default Button