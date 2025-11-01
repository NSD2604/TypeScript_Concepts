
import { type CoureseGoaltype as ctype } from '../App'
import CoureseGoal from './CoureseGoal'

type CourseGoalListProps = {
    result: ctype[];
    onDeleteGoal: (id: number) => void;

};

const CourseGoalList = ({ result, onDeleteGoal }: CourseGoalListProps) => {

    return (
        <>
            {
                result.map((item) => {

                    return (
                        <div key={item.id}>
                            <CoureseGoal id={item.id} title={item.title} description={item.description} onDelete={onDeleteGoal}>

                                <p>Learn it from scratch</p>
                            </CoureseGoal>
                        </div>

                    )

                })
            }
        </>

    )
}

export default CourseGoalList
