import { type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react'

type GenricComponent<T extends ElementType> = {
    as?: T,
    children?: ReactNode
} & ComponentPropsWithoutRef<T>
const Input = <T extends ElementType>({ as, children, ...props }: GenricComponent<T>) => {
    const Component = as || 'div';
    return (
        <div>
            <Component {...props} >{children}</Component>
        </div>
    )
}
export default Input
