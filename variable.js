var studentName = "Ravi";
var age = 35;
let marks = 80;
marks = 95;
marks=1000;
const college = "KL University";
console.log(studentName);
console.log(age);
console.log(marks);
console.log(college);

document.getElementById("student-details").textContent =
  [studentName, age, marks, college].join(", ");
