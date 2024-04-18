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
  const apiKey = 'sk-7y2Ojeb7Sm2k3Elq9a787fD32f6b4659BeD6AbFbAb94975c';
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