import React, { type FC, type PropsWithChildren } from 'react'

// interface CourseGoalProp{
// title:string,description:string,
// children:ReactNode
// }

type CourseGoalProp = PropsWithChildren<{ id: number, title: string, description: string, onDelete: (id: number) => void }>
const CoureseGoal: FC<CourseGoalProp> = ({ title, id, description, children, onDelete }) => {

    return (
        <article>
            <div>
                <h2>
                    {title}
                </h2>
                <p>{description}</p>
                <br />
                {children}
            </div>
            <button onClick={() => onDelete(id)}>Delete</button>
        </article>
    )
}

export default CoureseGoal
