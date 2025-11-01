
import type { ReactNode } from 'react'
import { type TeacherDetails as ttype, type StudentDetails as Stype } from './App'

type Resulttypr = ttype | Stype

type totaprop = Resulttypr & {
    children: ReactNode,

}
const DetailsData = (props: totaprop) => {

    return (
        <>
            {props.children}
            <div key={props.id}>
                <h3>Name:{props.name}</h3>
                {props.role === 'Student' && <h3>Marks:{props.marks}</h3>}
                <h3>Address:{props.address}</h3>
                <h3>Role:{props.role}</h3>
                <button onClick={() => props.onDeleteGoal?.(props.id, props.role)}>Delete</button>
            </div>
        </>

    )
}



export default DetailsData
