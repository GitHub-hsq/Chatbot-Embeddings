export function prettyObject(msg: any) {
  const obj = msg;
  if (typeof msg !== "string") {
    msg = JSON.stringify(msg, null, "  ");
  }
  if (msg === "{}") {
    return obj.toString();
  }
  if (msg.startsWith("```json")) {
    return msg;
  }
  return ["```json", msg, "```"].join("\n");
}

export function getHeaders() {
  const apiKey = 'sk-xelMFSsau8vAx93L26C4Ed9eE74d4f4bBa641bD837101232';
  const headers = {
    "Content-Type": "application/json",
    "x-requested-with": "XMLHttpRequest",
    "Accept": "application/json",
  };

  // (apiKey) => `Bearer ${apiKey.trim()}`;
  const makeBearer = (s: string) => `Bearer ${s.trim()}`;
  // @ts-ignore
  headers['Authorization'] = makeBearer(apiKey);

  return headers;
}