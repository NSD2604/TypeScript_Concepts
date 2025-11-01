import React, { useRef, type FormEvent } from 'react'


type NewGoalProps = {
    onAddGoal: (goal: string, summary: string) => void
}
const NewGoal = ({ onAddGoal }: NewGoalProps) => {
    const goal = useRef<HTMLInputElement>(null);
    const summary = useRef<HTMLInputElement>(null);

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const currentGoal = goal.current!.value;
        const currentSummary = goal.current!.value;
        e.currentTarget.reset()
        onAddGoal(currentGoal, currentSummary)
    }
    return (
        <form onSubmit={handleSubmit}>
            <p>
                <label htmlFor='goal'>Your Goal</label>
                <input type='text' id="goal" ref={goal} />
            </p>
            <p>
                <label htmlFor='summary'>Short Summary</label>
                <input type='text' id="summary" ref={summary} />
            </p>
            <p>
                <button>Add Goal</button>
            </p>
        </form>
    )
}

export default NewGoal
