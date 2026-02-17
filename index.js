/* ==============================
 SUBJECTS
================================ */
let subjects = [];

app.post("/subjects", (req, res) => {
  const newSubject = { id: subjects.length + 1, ...req.body };
  subjects.push(newSubject);
  res.status(201).json({ message: "Subject Created", data: newSubject });
});

app.get("/subjects", (req, res) => {
  res.json(subjects);
});

app.put("/subjects/:id", (req, res) => {
  const subject = subjects.find((s) => s.id == req.params.id);
  if (!subject) return res.status(404).json({ message: "Subject Not Found" });

  Object.assign(subject, req.body);
  res.json({ message: "Subject Updated", data: subject });
});

app.delete("/subjects/:id", (req, res) => {
  const index = subjects.findIndex((s) => s.id == req.params.id);
  if (index === -1)
    return res.status(404).json({ message: "Subject Not Found" });

  subjects.splice(index, 1);
  res.json({ message: "Subject Deleted" });
});

app.listen(3000, () => {
  console.log("Server Running on Port 3000");
});
