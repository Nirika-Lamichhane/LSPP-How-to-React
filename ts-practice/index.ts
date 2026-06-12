
interface Student {
  id: number;
  name: string;
  scores: number[];
  isActive: boolean;
}

const students: Student[] = [
  { id: 1, name: "Purna Shrestha", scores: [85, 90, 78], isActive: true },
  { id: 2, name: "Bijen Shrestha", scores: [92, 88, 95], isActive: true },
  { id: 3, name: "Sayomi Prajapati", scores: [60, 55, 70], isActive: false },
  { id: 4, name: "Suichhya Tamrakar", scores: [88, 91, 85], isActive: true },
];


// Task 1
const getStudentSummary = ({ name, scores }: Student) => {
  const average = scores.reduce((sum, s) => sum + s, 0) / scores.length;
  return { name, average: Math.round(average * 100) / 100 };
};

// Task 2
const activeStudentResults = students
  .filter((s) => s.isActive)
  .map((s) => {
    const { name, average } = getStudentSummary(s);
    return {
      name,
      average,
      status: average >= 80 ? "Pass" : "Needs Improvement",
    };
  });

// Task 3
const updatedStudent = {
  ...students[0],
  isActive: false,
  droppedOn: new Date().toLocaleDateString(),
};

// Task 4
activeStudentResults.forEach(({ name, average, status }) => {
  const icon = status === "Pass" ? "✅" : "⚠️";
  console.log(
    `${icon} ${name} ${status === "Pass" ? `passed with an average of ${average}` : `needs improvement (average: ${average})`}`,
  );
});


