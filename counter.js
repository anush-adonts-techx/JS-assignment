// Part A: Counter Module
// In counter.js, create a count variable and only export 2 helper functions to update it (increment, reset):
let count=0;
export function increment(){
    count++;
    return count;
}
export function reset(){
    count=0;
    return count;
}
