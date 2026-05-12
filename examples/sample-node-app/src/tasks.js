export function scoreTask(task) {
  const impact = Number(task.impact || 0);
  const confidence = Number(task.confidence || 0);
  const effort = Math.max(1, Number(task.effort || 1));
  return Math.round((impact * confidence * 10) / effort);
}
