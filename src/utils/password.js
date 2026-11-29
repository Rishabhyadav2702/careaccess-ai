export function evaluatePasswordStrength(password) {
  let score = 0;
  const checks = {
    length: password.length >= 8,
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  if (checks.length) score += 1;
  if (checks.lower && checks.upper) score += 1;
  if (checks.number) score += 1;
  if (checks.special && password.length >= 10) score += 1;

  const labels = ["Weak", "Weak", "Fair", "Good", "Strong"];
  const classes = ["weak", "weak", "fair", "good", "strong"];

  return {
    score,
    label: password ? labels[score] : "",
    className: classes[score],
    checks,
  };
}
