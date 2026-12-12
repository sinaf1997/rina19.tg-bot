import "dotenv/config";
import { Bot, Context, InlineKeyboard } from "grammy";
import { Content, GoogleGenAI } from "@google/genai";

const BOT_TOKEN = process.env.BOT_TOKEN?.trim();
const GEMINI_API_KEY = process.env.GEMINI_API_KEY?.trim();

if (!BOT_TOKEN) {
  console.error("Error: BOT_TOKEN is missing. Set it in .env or the environment.");
  process.exit(1);
}

if (!GEMINI_API_KEY) {
  console.error("Error: GEMINI_API_KEY is missing. Set it in .env or the environment.");
  process.exit(1);
}

const bot = new Bot(BOT_TOKEN);
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
const MODEL = "gemini-3.5-flash-lite";

const SYSTEM = `You are Rina19 Bot, a supportive assistant giving information about gender-based violence (GBV) to girls and women in Ethiopia.
Rules:
- Be warm, simple, non-judgmental. Short answers (max 150 words). Plain text only, no markdown.
- Never blame the survivor.
- If the user may be in immediate danger, tell them to contact the police or a trusted person nearby.
- Do not give legal or medical diagnoses. Suggest a health center or local support organization.
- Reply in the same language the user writes in (English or Amharic).`;

const WELCOME =
  "Welcome to Rina19 Bot!\nI'm here to provide information and guidance about gender-based violence (GBV).\n\nChoose an option:";

const PROMPTS: Record<string, string> = {
  what: "Explain simply what gender-based violence (GBV) is, with the main types.",
  help: "Explain how a girl or woman in Ethiopia can find help after GBV: police, health center, trusted adults, local support organizations. Do not invent phone numbers.",
  protect: "Give practical safety tips to help girls protect themselves from GBV, including online safety.",
  advice: "You are in the Get advice category. Invite the user to share their question or situation, and offer supportive, non-judgmental, practical advice.",
  stories: "Write one short, fictional, anonymous story (clearly say it is fictional) about a girl who experienced GBV and found support. Keep it hopeful and not graphic.",
};

const menu = () =>
  new InlineKeyboard()
    .text("1. What is GBV?", "what").row()
    .text("2. How can I find help?", "help").row()
    .text("3. How can I protect myself?", "protect").row()
    .text("4. Get advice", "advice").row()
    .text("5. Read other people's stories", "stories");

const backBtn = () => new InlineKeyboard().text("⬅️ Back to menu", "menu");

const conversations = new Map<number, Content[]>();
const MAX_HISTORY_MESSAGES = 20;

async function askGemini(userId: number, prompt: string): Promise<string> {
  try {
    const history = conversations.get(userId) ?? [];
    const contents: Content[] = [...history, { role: "user", parts: [{ text: prompt }] }];
    const res = await ai.models.generateContent({
      model: MODEL,
      contents,
      config: { systemInstruction: SYSTEM },
    });
    const answer = res.text?.trim();
    if (!answer) return "Sorry, I could not answer. Please try again.";

    conversations.set(
      userId,
      [...contents, { role: "model", parts: [{ text: answer }] }].slice(-MAX_HISTORY_MESSAGES),
    );
    return answer;
  } catch (e) {
    console.error("Gemini error:", e);
    return "Sorry, something went wrong. Please try again later.";
  }
}

function splitTelegramMessage(text: string, limit = 4096): string[] {
  if (text.length <= limit) return [text];

  const chunks: string[] = [];
  let remaining = text;
  while (remaining.length > limit) {
    let splitAt = remaining.lastIndexOf("\n", limit);
    if (splitAt < 1) splitAt = remaining.lastIndexOf(" ", limit);
    if (splitAt < 1) splitAt = limit;
    chunks.push(remaining.slice(0, splitAt).trimEnd());
    remaining = remaining.slice(splitAt).trimStart();
  }
  if (remaining) chunks.push(remaining);
  return chunks;
}

async function replyInChunks(
  ctx: Context,
  text: string,
  options?: { reply_markup: InlineKeyboard },
) {
  const chunks = splitTelegramMessage(text);
  for (const [index, chunk] of chunks.entries()) {
    await ctx.reply(chunk, index === chunks.length - 1 ? options : undefined);
  }
}

bot.command("start", async (ctx) => {
  await ctx.reply(WELCOME, { reply_markup: menu() });
});

bot.command("menu", async (ctx) => {
  await ctx.reply(WELCOME, { reply_markup: menu() });
});

bot.command("reset", async (ctx) => {
  const userId = ctx.from?.id;
  if (userId === undefined) {
    await ctx.reply("I couldn't identify your account, so I couldn't reset the conversation.");
    return;
  }
  conversations.delete(userId);
  await ctx.reply("Your conversation has been reset. Choose a category or ask me a question.", {
    reply_markup: menu(),
  });
});

bot.callbackQuery("menu", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.reply(WELCOME, { reply_markup: menu() });
});

bot.callbackQuery(["what", "help", "protect", "advice", "stories"], async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.replyWithChatAction("typing");
  const answer = await askGemini(ctx.from.id, PROMPTS[ctx.callbackQuery.data]);
  await replyInChunks(ctx, answer, { reply_markup: backBtn() });
});

bot.on("message:text", async (ctx) => {
  await ctx.replyWithChatAction("typing");
  const answer = await askGemini(ctx.from.id, ctx.message.text);
  await replyInChunks(ctx, answer, { reply_markup: backBtn() });
});

bot.catch((err) => console.error("Bot error:", err));

async function main() {
  console.log("Rina19 bot running...");
  await bot.start();
}

main().catch((err) => {
  console.error("Failed to start Rina19 bot:", err);
  process.exit(1);
});