import React, { type ReactNode } from 'react'


type festType={
    image:{
        src:string,
        alt:string
    },
    children:ReactNode
}
const Festival = ({image,children}:festType) => {
  return (
 <>
 <img {...image} />
 {children}
 </>
  )
}

export default Festival
