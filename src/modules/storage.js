const goals = [];

export function addGoal(goal) {
    goals.push(goal);
}

export function getGoals() {
    return [...goals];
}

export function removeGoal(index) {
  if (typeof index !== 'number') return;
  goals.splice(index, 1);
}