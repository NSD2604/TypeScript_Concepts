import React, {
    forwardRef,
    useImperativeHandle,
    useRef,
    type Ref,
} from "react";

// Define the type of methods we want to expose
export interface InputRef {
    focus: () => void;
    clear: () => void;
    getValue: () => string;
}

// ForwardRef lets us attach a ref from parent
const CustomInput = forwardRef(function CustomInput(
    props: React.InputHTMLAttributes<HTMLInputElement>,
    ref: Ref<InputRef>
) {
    const inputRef = useRef<HTMLInputElement>(null);

    // Expose custom methods to parent
    useImperativeHandle(ref, () => ({
        focus() {
            inputRef.current?.focus();
        },
        clear() {
            if (inputRef.current) inputRef.current.value = "";
        },
        getValue() {
            return inputRef.current?.value || "";
        },
    }));

    return <input {...props} ref={inputRef} />;
});

export default CustomInput;
