import { type ReactNode } from 'react'

type WarningBoxProps = {
    mode: 'warning';
    severity: "low" | "medium" | "high"; //? says that this property is optional
    children: ReactNode;
}

type HintBoxProps = {
    mode: 'hint';
    children: ReactNode;
}
type InfoBoxProps = WarningBoxProps | HintBoxProps

const InfoBox = (props: InfoBoxProps) => {
    const { mode, children } = props;
    if (mode === 'hint') {
        return (
            <aside className="infobox infobox-hint">
                <p>{children}</p>
            </aside>
        )
    }
    const { severity } = props;
    return (
        <aside className={`infobox infobox-warning warning--${severity}`}>
            {mode === 'warning' ? <h2>Warning</h2> : null}

            <p>{children}</p>
        </aside>
    )
}

export default InfoBox
