function createUser(name, age) {
  if (
    typeof name !== "string" ||
    typeof age !== "number" ||
    name.trim() === "" ||
    age <= 0
  ) {
    throw new Error(
      "Invalid input. Name must be a non-empty string and age must be a positive number.",
    );
  } else {
    return { name, age };
  }
}
function getUserInfo(user) {
  if (typeof user !== "object" || user === null || !user.name || !user.age) {
    throw new Error(
      "Invalid user object. User must be a non-null object with name and age properties.",
    );
  } else {
    return `Name: ${user.name}, Age: ${user.age}`;
  }
}

module.exports = { createUser, getUserInfo };