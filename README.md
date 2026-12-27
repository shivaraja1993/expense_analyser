1. What did you predict for Warmup.js, and what did it print? Explain the first line and the error from Part B.\
    I predicted output as below\
    - undefined
    - 99,1
    - 3
    - looks like last console.log statement had some error

    First line printed undefined due to hoisting of variable a defined using var keyword.
    Error from part B is because JS wont allow accessing variables declared using keywords let and const before declaration.

2. Why did Loop finished print before Async read finished? Who did the reading while your loop was running?\
    Loop finished print before Async read because readFile is an Async function and its execution is pushed to event queue, whereas loop is not async operation so it executes as part of current call stack. Once current call stack becomes empty then the async task(callback which passed) is moved to call stack for execution. Meanwhile async reading file opearation gets executed by the OS through libuv.

3. How does tracker remember spent after createBudgetTracker has returned?\
    It is because since spent was within the scope of createBudgetTracker, and there still exists a variable holding reference to spent(inside returned function), JS preserves its outer scope context(spent) through closure.

4. What does the ^ in front of the lodash version in package.json mean, and why is package-lock.json created?\
    It indicates that npm is allowed to install any latest minor version of that package. package-lock.json is created to make sure multilpe people working on same repo will have same versions of packages installed when they run install package script.