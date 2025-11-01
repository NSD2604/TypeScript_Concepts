import React, { forwardRef } from "react";

// Define props for Input component
type InputProps = React.ComponentProps<"input"> & {
    label: string;
};

// Create a reusable Input component with forwardRef
const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, ...props }, ref) => {
        return (
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem" }}>
                    {label}
                </label>
                <input ref={ref} {...props} style={{ padding: "0.5rem", width: "200px" }} />
            </div>
        );
    }
);

export default Input;