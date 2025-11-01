import React, { type ComponentPropsWithoutRef } from 'react'

type ButtonType = ComponentPropsWithoutRef<'button'> & {
  href?: never
}


type AnchorType = ComponentPropsWithoutRef<'a'> & {
  href?: string
}

function isAnchorProp(props: ButtonType | AnchorType): props is AnchorType {
  return 'href' in props
}

const Button = (props: AnchorType | ButtonType) => {
  if (isAnchorProp(props)) {
    return <a {...props}></a>
  }
  return <button {...props}></button>
}

export default Button
