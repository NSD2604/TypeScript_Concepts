import { ComponentPropsWithoutRef, FormEvent } from 'react'

type FormProp = ComponentPropsWithoutRef<'form'> & {
    onSave: (value: unknown) => void;
}
const Form = ({ onSave, children, ...otherprops }: FormProp) => {
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formdata = new FormData(event.currentTarget);
        const data = Object.fromEntries(formdata)
        onSave(data)
    }
    return <form onSubmit={handleSubmit} {...otherprops}>{children}</form>
}

export default Form
