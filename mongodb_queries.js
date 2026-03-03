// ============================================================
// NoSQL MongoDB Tasks  |  Somaia Mahmoud Shapaan
// Database: school  |  Collection: students
// ============================================================

// Task 1 – Insert one document
use school

db.students.insertOne({
    name: "Liam",
    age: 20,
    major: "Physics"
})

// Task 2 – Insert multiple documents
db.students.insertMany([
    { name: "Emma", age: 22, major: "Math" },
    { name: "Noah", age: 21, major: "Biology" }
])

// Task 3 – Find documents
// Find students majoring in Math
db.students.find({ major: "Math" }).toArray()

// Find students older than 20
db.students.find({ age: { $gt: 20 } }).toArray()

// Task 4 – Update one field
db.students.updateOne(
    { name: "Noah" },
    { $set: { major: "Computer Science" } }
)

// Task 5 – Unset (remove) a field
db.students.updateOne(
    { name: "Emma" },
    { $unset: { age: "" } }
)

// Task 6 – Range query
db.students.find({
    age: { $gte: 20, $lte: 22 }
})

// Task 7 – Aggregation: count students per major
db.students.aggregate([
    { $group: { _id: "$major", count: { $sum: 1 } } }
])
