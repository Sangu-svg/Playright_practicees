function getCurrentDateTime(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth());
  const day = String(now.getDate());
  const minutes = String(now.getMinutes())
  const hours =String(now.getHours)
  const seconds = String(now.getSeconds())
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}