// pages/api/students.js

export default function handler(req, res) {
  const dummyStudents = [
    { id: 1, name: "Alice Johnson", class: "10A", attendance: "95%" },
    { id: 2, name: "Bob Smith", class: "10B", attendance: "88%" },
    { id: 3, name: "Charlie Lee", class: "9C", attendance: "92%" },
    { id: 4, name: "Diana Rose", class: "10A", attendance: "85%" },
  ];

  res.status(200).json(dummyStudents);
}
