import { ComponentPropsWithoutRef } from 'react'

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
    href?: never
}

type AnchorProps = ComponentPropsWithoutRef<'a'> & {
    href?: string
}

function isAnchorProp(props: ButtonProps | AnchorProps): props is AnchorProps {
    return 'href' in props;
}
const Button = (props: AnchorProps | ButtonProps) => {


    if (isAnchorProp(props)) {
        return <a{...props}></a>
    }
    return <button{...props}></button>

}

export default Button
