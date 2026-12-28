export default {
  async fetch(request) {
    if (request.method !== "POST") return new Response(null, { status: 403 });
    return fetch("https://asahichang.com/award2026/telegram_bot.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Telegram-Bot-Api-Secret-Token": request.headers.get("X-Telegram-Bot-Api-Secret-Token") || ""
      },
      body: request.body
    });
  }
};
