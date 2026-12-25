let lastTask: Promise<unknown> = Promise.resolve();

/** Runs one task at a time, across all open tabs where the browser supports it. */
export function runExclusively<Result>(name: string, task: () => Promise<Result>): Promise<Result> {
  if (navigator.locks) return navigator.locks.request(name, task) as Promise<Result>;

  const run = lastTask.then(task, task);
  lastTask = run;
  return run;
}
