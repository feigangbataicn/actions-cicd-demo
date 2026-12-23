export function formatGreeting(name) {
  const clean = String(name ?? "").trim();
  if (!clean) {
    throw new Error("Name cannot be empty");
  }
  return `你好，${clean}！出错啦。`;
}
