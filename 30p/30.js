let students = [
{ id: 1, name: "Nguyen Văn A", score: 8.5, gender: "Nam" },
{ id: 2, name: "Trân Thị B", score: 4.2, gender: "Nữ" },
{ id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
{ id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
{ id: 5, name: "Hoang Văn E", score: 3.8, gender: "Nam" }
];


let bestStudent = students.filter(function(score){
    return students.score >= 8;
});
console.log(bestStudent);


let 



