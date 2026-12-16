function validateRecommendationInput(body) {
  if (
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body) ||
    typeof body.userInput !== 'string' ||
    !body.userInput.trim()
  ) {
    return false;
  }

  return true;
}

module.exports = { validateRecommendationInput };
