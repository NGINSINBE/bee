// ===== HOMEWORK ASSIGNMENT =====
// Grade Calculator for 5 Subjects

console.log("=== Homework: Grade Calculator ===");

// TODO: Step 1 - Declare an array with 5 subject marks
let marks=[50, 100, 70, 60, 90]
// TODO: Step 2 - Loop through the array to compute the total
let Total=0
for(let i=0; i<5; i++){
    Total+=marks[i]
}
console.log("total:", Total)
// TODO: Step 3 - Calculate average from the total
let average=Total/5
console.log("average:", average)
// TODO: Step 4 - Use if-else to print the overall grade
// Grade rules: A (90+), B (80–89), C (70–79), F (<70)
if (average>=90){
    console.log("Grade A")
}
else if(average>=80){
    console.log("Grade B")
}
else if(average>=70){
    console.log("Grade C")
}
else{
    console.log("Grade F (Failed)")
}