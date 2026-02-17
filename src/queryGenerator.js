function generateQuery(user) {
  const parts = [];

  if (user.full_name) parts.push(user.full_name);
  if (user.company) parts.push(user.company);
  if (user.location) parts.push(user.location);

  return parts.join(" ");
}

module.exports = { generateQuery };
