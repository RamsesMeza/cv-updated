fetch("http://localhost:3000/users/5", {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Ramses",
    email: "ramses@email.com",
  }),
});
