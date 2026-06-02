// TODO: Create a global variable called globalCount
let globalCount = 0; // This is global scope - accessible anywhere

// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
  let localCount = 10; // This only exists inside this function
  console.log("Inside function - localCount:", localCount);
  console.log("Inside function - globalCount:", globalCount);
}

// TODO: Create a function that tries to modify both variables
function modifyBothVariables() {
  globalCount = globalCount + 5;

  // localCount = localCount + 5; // This would cause an error - localCount doesn't exist here
  let localCount = 100; // This creates a NEW local variable, doesn't touch the one above
  console.log("Inside modifyBothVariables - new localCount:", localCount);
  console.log("Inside modifyBothVariables - globalCount:", globalCount);
}

// TODO: Create a Student constructor function
function Student(name, age, course, studentId) {
  // Properties
  this.name = name;
  this.age = age;
  this.course = course;
  this.studentId = studentId;
  this.grades = [];

  // Method
  this.addGrade = function (grade) {
    this.grades.push(grade);
  };

  this.getAverage = function () {
    if (this.grades.length === 0) return 0;
    let sum = 0;
    for (let i = 0; i < this.grades.length; i++) {
      sum += this.grades[i];
    }
    return sum / this.grades.length;
  };
}

// TODO: Create several student instances
const student1 = new Student("Thabo", 20, "Web Development", "WD001");
const student2 = new Student("Aisha", 22, "Data Science", "DS002");
const student3 = new Student("Lerato", 19, "Web Development", "WD003");

student1.addGrade(85);
student1.addGrade(90);
student2.addGrade(78);
student2.addGrade(88);
student2.addGrade(92);

// TODO: Create an object literal with nested properties
const course = {
  title: "Front-End Web Development",
  code: "FEWD101",
  duration: "6 months",
  lecturer: {
    firstName: "Sibongile",
    lastName: "Mpeta",
    email: "wendympeta@icloud.com",
    office: {
      building: "Tech Block",
      room: "T204",
    },
  },
  schedule: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    time: "08:30 - 16:30",
    venue: "Class 2",
  },
  modules: ["HTML", "CSS", "JavaScript"],
  displayInfo: function () {
    return `${this.title} - ${this.code} with ${this.lecturer.firstName} ${this.lecturer.lastName}`;
  },
};

// ---------- TESTING ALL CODE ----------
console.log("=== SCOPE DEMONSTRATION ===");
console.log("Global count before:", globalCount);

demonstrateLocalScope();
modifyBothVariables();

console.log("Global count after:", globalCount);
// console.log(localCount); // This would throw ReferenceError - localCount is not defined

console.log("\n=== STUDENT CONSTRUCTOR ===");
console.log("Student 1:", student1.name, "- Avg:", student1.getAverage());
console.log("Student 2:", student2.name, "- Avg:", student2.getAverage());
console.log("Student 3:", student3.name, "- Course:", student3.course);

console.log("\n=== NESTED OBJECT LITERAL ===");
console.log("Course Info:", course.displayInfo());
console.log(
  "Lecturer Office:",
  course.lecturer.office.building,
  course.lecturer.office.room,
);
console.log(
  "Schedule:",
  course.schedule.days.join(", "),
  "at",
  course.schedule.time,
);
console.log("Modules:", course.modules.join(", "));
