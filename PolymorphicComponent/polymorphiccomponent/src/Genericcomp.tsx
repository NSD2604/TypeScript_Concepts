import React, { type ComponentPropsWithoutRef, type ElementType } from "react";

// Generic props type (children automatically typed by ComponentPropsWithoutRef)
type GenericProps<T extends ElementType> = {
    as?: T;
} & ComponentPropsWithoutRef<T>;

const Genericcomp = <T extends ElementType>({
    as,
    ...rest
}: GenericProps<T>) => {
    const Component = as || "div";
    return <Component {...rest} />;
};

export default Genericcomp;
