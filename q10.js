function gradeScore(score) {
    if (score >= 70 && score <= 100){
        return "A"
    }else if(score >= 60){
        return "B"
    }else if(score >= 50){
        return "C"
    }else if(score >= 40){
        return "D"
    }else{
        return "f"
    }
}

function summarizeStudent(students) {
  return students.map(student => {
    const grade = gradeScore(student.score);
    return `${student.name} scored ${student.score} — Grade: ${grade}`;
  });
}


const students = [
  { name: 'Amara', score: 88 },
  { name: 'Tunde', score: 62 },
  { name: 'Ngozi', score: 45 },
  { name: 'Sola', score: 30 }
];

console.log(summarizeStudent(students));