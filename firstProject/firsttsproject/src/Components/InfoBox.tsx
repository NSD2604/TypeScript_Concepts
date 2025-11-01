import React, { type ReactNode } from 'react'

type InfoBoxProps = {
    mode: "hint" | "warning";
    severity: "low" | "medium" | "high";
    children: ReactNode
}
const InfoBox = ({ mode, children }: InfoBoxProps) => {
    return (
        <div>
            {mode === 'warning' ? <p>Warning!!</p> : null}
            <p>{children}</p>
        </div>
    )
}

export default InfoBox
