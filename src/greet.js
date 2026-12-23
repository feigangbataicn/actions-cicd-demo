export function formatGreeting(name) {
  const clean = String(name ?? "").trim();
  if (!clean) {
    throw new Error("Name cannot be empty");
  }
  return `你好，${clean}！CI/CD 自动部署已生效。`;
}
