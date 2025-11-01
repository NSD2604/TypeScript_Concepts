import React, {
    forwardRef,
    useImperativeHandle,
    useRef,
    type Ref,
} from "react";

// 1. Define what the parent can access
export interface InputRef {
    focus: () => void;
    clear: () => void;
}

// 2. Create the component with forwardRef
const CustomInput = forwardRef(function CustomInput(
    props: React.InputHTMLAttributes<HTMLInputElement>,
    ref: Ref<InputRef>
) {
    const inputRef = useRef<HTMLInputElement>(null);

    // 3. Expose only specific methods
    useImperativeHandle(ref, () => ({
        focus: () => inputRef.current?.focus(),
        clear: () => {
            if (inputRef.current) inputRef.current.value = "";
        },
    }));

    return <input {...props} ref={inputRef} />;
});

export default CustomInput;
