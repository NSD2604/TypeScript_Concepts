import { forwardRef, useImperativeHandle, useRef, type ComponentPropsWithoutRef, type FormEvent, type ReactNode } from 'react'

type formProp = ComponentPropsWithoutRef<'form'> & {
    children: ReactNode,
    onSave: (value: unknown) => void
}
export type FormHandle = {
    clear: () => void
}
const Form = forwardRef<FormHandle, formProp>(function Form({ children, onSave, ...props }, ref) {
    const formRef = useRef<HTMLFormElement>(null)
    useImperativeHandle(ref, () => {
        return {
            clear() {
                formRef.current?.reset();
            }
        }
    })
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const Formdata = new FormData(event.currentTarget);
        const data = Object.fromEntries(Formdata);
        onSave(data);
        formRef.current?.reset()
    }
    return (
        <div>
            <form onSubmit={handleSubmit} {...props} ref={formRef}>{children}</form>
        </div>
    )
}
)

export default Form
