import React, { type ReactNode } from 'react'
import './App.css'

type inputprop = {
    sty: string,
    children: ReactNode
}

const Input = ({ sty, children }: inputprop) => {
    return (
        <div className={sty}>
            {children}
        </div>
    )
}

export default Input
