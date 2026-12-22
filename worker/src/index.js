const ALLOWED_ORIGIN = "https://k49murata-rn-dotcom.github.io";

function json(data, status = 200, origin = ALLOWED_ORIGIN) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (origin !== ALLOWED_ORIGIN) return json({ error: "許可されていない接続元です。" }, 403);
    if (request.method === "OPTIONS") return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400",
        "Vary": "Origin"
      }
    });
    if (request.method !== "POST") return json({ error: "POSTで送信してください。" }, 405);
    if (!env.OPENAI_API_KEY) return json({ error: "AIサーバーの設定が完了していません。" }, 503);

    let body;
    try { body = await request.json(); } catch { return json({ error: "送信内容を読み取れません。" }, 400); }
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message) return json({ error: "メッセージを入力してください。" }, 400);
    if (message.length > 2000) return json({ error: "メッセージは2000文字以内にしてください。" }, 413);

    try {
      const upstream = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + env.OPENAI_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-6.3-astra",
          instructions: "あなたはJ.A.R.V.I.S.という日本語アシスタントです。丁寧で簡潔に、安全で年齢に適した回答をしてください。危険な行為を助けず、分からないことは分からないと伝えてください。",
          input: message,
          max_output_tokens: 400
        })
      });
      const result = await upstream.json();
      if (!upstream.ok) {
        return json({ error: "AIサービスでエラーが発生しました。設定や利用状況を確認してください。" }, 502);
      }
      const answer = (result.output || [])
        .filter(item => item.type === "message")
        .flatMap(item => item.content || [])
        .filter(item => item.type === "output_text")
        .map(item => item.text)
        .join("\n")
        .trim();
      if (!answer) return json({ error: "AIから回答を受け取れませんでした。" }, 502);
      return json({ reply: answer });
    } catch {
      return json({ error: "AIサーバーに接続できませんでした。" }, 502);
    }
  }
};
