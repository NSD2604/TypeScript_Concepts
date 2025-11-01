import React, { type ReactNode } from 'react'

type imgprop ={
  image:{
    src:string;
    alt:string;
  };
  children:ReactNode
}

function Header({image,children}:imgprop) {
  return (
  <>
  <header>
    <img src={image.src} alt={image.alt}/>
    <br/>
  {/* since we are using same name ie src and alt we can also use below syntax */}
  <img {...image}/>
    {children}
  </header>
  </>
  )
}

export default Header
