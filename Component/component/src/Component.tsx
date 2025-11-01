import { type ComponentPropsWithoutRef, type ReactNode } from 'react'

type example = ComponentPropsWithoutRef<'input'> & {
    data: string,
    children?: ReactNode
}
const Component = ({ ...props }: example) => {
    return (
        <>
            {props.children}
            <label htmlFor={props.id}>{props.data}</label>
            <input id={props.id} {...props} />
        </>
    )
}

export default Component
 