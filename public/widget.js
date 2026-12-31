// Ask Ali chat box. Embed with:
//   <script src="widget.js" data-api="https://your-backend.example" defer></script>
// Optional: data-name="Ali". Replies are built as text nodes, never as HTML.
(() => {
  const script = document.currentScript;
  const api = (script.dataset.api || "http://localhost:8000").replace(/\/$/, "");
  const name = script.dataset.name || "Ali";
  const STORE = "ask-ali-chat";
  const PRIVACY = script.dataset.privacy || new URL("privacy.html", script.src).href;
  const NOTICE = "I'm an AI assistant and can make mistakes. Chats are saved for up to 90 days. Please don't share sensitive data.";
  const PURPOSES = [
    ["recruiting", "Recruiting"],
    ["collaboration", "Collaboration"],
    ["curiosity", "Just curious"],
    ["other", "Something else"],
  ];

  let state = { session: null, purpose: null, messages: [] };
  try {
    state = { ...state, ...JSON.parse(sessionStorage.getItem(STORE)) };
  } catch {}
  const save = () => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(state));
    } catch {}
  };

  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `
<style>
  :host { all: initial; }
  * { box-sizing: border-box; font-family: Inter, system-ui, sans-serif; }
  [hidden] { display: none !important; }
  .launch { position: fixed; right: 20px; bottom: 20px; z-index: 2147483000; border: 0;
    border-radius: 999px; padding: 14px 20px; font-size: 15px; font-weight: 600; cursor: pointer;
    background: var(--color-secondary, #006a61); color: #fff; box-shadow: 0 6px 24px #0003; }
  .panel { position: fixed; right: 20px; bottom: 20px; z-index: 2147483000; display: flex;
    flex-direction: column; width: min(380px, calc(100vw - 24px)); height: min(560px, calc(100dvh - 40px));
    background: #fff; color: #191c1e; border: 1px solid #e0e3e5; border-radius: 16px;
    box-shadow: 0 12px 40px #0003; overflow: hidden; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px;
    background: #131b2e; color: #fff; font-size: 15px; font-weight: 600; }
  header button { background: none; border: 0; color: #fff; font-size: 22px; cursor: pointer; }
  .log { flex: 1; overflow-y: auto; padding: 14px; font-size: 14px; line-height: 1.5; }
  .msg { max-width: 88%; margin: 0 0 10px; padding: 9px 12px; border-radius: 12px;
    white-space: pre-wrap; overflow-wrap: anywhere; background: #f2f4f6; }
  .user { margin-left: auto; background: var(--color-secondary, #006a61); color: #fff; }
  .error { background: #fdecea; color: #8a1c13; }
  .notice { font-size: 12px; color: #45464d; margin: 0 0 12px; }
  a { color: var(--color-secondary, #006a61); }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
  .chips button { border: 1px solid #c6c6cd; background: #fff; border-radius: 999px;
    padding: 6px 12px; font-size: 13px; cursor: pointer; color: #191c1e; }
  form { display: flex; gap: 8px; padding: 10px; border-top: 1px solid #e0e3e5; }
  textarea { flex: 1; resize: none; border: 1px solid #c6c6cd; border-radius: 10px; padding: 9px;
    font-size: 16px; height: 44px; color: #191c1e; background: #fff; }
  form button { border: 0; border-radius: 10px; padding: 0 16px; font-weight: 600; cursor: pointer;
    background: #131b2e; color: #fff; }
  form button:disabled { opacity: .5; cursor: default; }
  .failed { opacity: .55; }
  @media (max-width: 480px) { .panel { right: 12px; bottom: 12px; } }
  :focus-visible { outline: 2px solid var(--color-secondary, #006a61); outline-offset: 2px; }
</style>
<button class="launch" type="button" aria-haspopup="dialog"></button>
<section class="panel" role="dialog" hidden>
  <header><span class="title"></span><button type="button" aria-label="Close chat">&times;</button></header>
  <div class="log" role="log" aria-live="polite"></div>
  <form>
    <textarea maxlength="1000" aria-label="Your question" placeholder="Ask a question"></textarea>
    <button type="submit">Send</button>
  </form>
</section>`;

  const $ = (selector) => root.querySelector(selector);
  const launch = $(".launch"), panel = $(".panel"), log = $(".log");
  const form = $("form"), input = $("textarea"), send = $("form button");
  launch.textContent = `Ask about ${name}`;
  $(".title").textContent = `Ask about ${name}`;
  panel.setAttribute("aria-label", `Ask about ${name}`);

  const node = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };

  // Supports only what replies use: **bold**, "- " lists, links and emails.
  // Underscores are left alone because file names contain them.
  const TOKEN = /\*\*([^*\n]+)\*\*|(https?:\/\/[^\s<>()]+|github\.com\/[^\s<>()]+)|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;
  function render(target, text) {
    const plain = text.replace(/^[-*] /gm, "• ");
    let last = 0;
    for (const match of plain.matchAll(TOKEN)) {
      target.append(plain.slice(last, match.index));
      last = match.index + match[0].length;
      const [whole, bold, url, email] = match;
      if (bold) {
        target.append(node("strong", "", bold));
        continue;
      }
      const shown = url ? url.replace(/[.,;:!?]+$/, "") : email;
      const link = node("a", "", shown);
      link.href = email ? `mailto:${email}` : shown.startsWith("http") ? shown : `https://${shown}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      target.append(link, whole.slice(shown.length));
    }
    target.append(plain.slice(last));
  }

  function show(role, text) {
    const bubble = node("div", `msg ${role}`);
    if (role === "bot") render(bubble, text);
    else bubble.textContent = text;
    log.append(bubble);
    log.scrollTop = log.scrollHeight;
    return bubble;
  }

  function add(role, text) {
    state.messages.push([role, text]);
    state.messages = state.messages.slice(-40);
    save();
    return show(role, text);
  }

  function start() {
    const notice = node("p", "notice", `${NOTICE} `);
    const privacy = node("a", "", "Privacy");
    privacy.href = PRIVACY;
    privacy.target = "_blank";
    privacy.rel = "noopener";
    notice.append(privacy);
    log.replaceChildren(notice);
    show("bot", `Hi! Ask me about ${name}'s experience, projects, skills or availability.`);
    if (!state.purpose && !state.messages.length) {
      show("bot", "What brings you here? (optional)");
      const chips = node("div", "chips");
      for (const [value, label] of PURPOSES) {
        const chip = node("button", "", label);
        chip.type = "button";
        chip.onclick = () => {
          state.purpose = value;
          save();
          chips.remove();
          show("bot", "Thanks. What would you like to know?");
          input.focus();
        };
        chips.append(chip);
      }
      log.append(chips);
    }
    for (const [role, text] of state.messages) show(role, text);
  }

  function failure(status, body, wait) {
    if (status === 429) {
      const seconds = Number(wait);
      const when = !seconds ? "some time" : seconds < 120 ? `${seconds} seconds` : `about ${Math.ceil(seconds / 60)} minutes`;
      return `Servers are busy at the moment, please try after ${when}.`;
    }
    if (status === 422) return "That message couldn't be sent. Please keep it under 1,000 characters.";
    return typeof body?.detail === "string" ? body.detail : "Something went wrong. Please try again.";
  }

  let busy = false;
  async function submit() {
    const message = input.value.trim();
    if (!message || busy) return;
    busy = send.disabled = true;
    log.querySelector(".chips")?.remove();
    // Stored only once answered, so a reload never shows a failed message as sent.
    log.querySelectorAll(".error, .failed").forEach((old) => old.remove());
    const asked = show("user", message);
    input.value = "";
    const waiting = show("bot", "Thinking…");
    try {
      const response = await fetch(`${api}/chat/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, session_id: state.session, purpose: state.purpose }),
        signal: AbortSignal.timeout(90000),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        fail(failure(response.status, body, response.headers.get("Retry-After")));
      } else {
        await receive(response);
      }
    } catch {
      fail("Can't reach the assistant. Please check your connection and try again.");
    }
    log.removeAttribute("aria-busy");
    busy = send.disabled = false;

    function fail(text) {
      waiting.remove();
      asked.classList.add("failed");
      show("error", text);
      input.value = message;
    }

    // One JSON object per line: pieces of text, then "done" or "error".
    async function receive(response) {
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = "", reply = "";
      log.setAttribute("aria-busy", "true"); // announce once complete
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += value;
        const lines = buffer.split("\n");
        buffer = lines.pop();
        for (const line of lines) {
          const event = JSON.parse(line);
          if (event.error) return fail(event.error);
          if (event.done) {
            state.session = event.session_id; // expired sessions get a new id
            state.messages.push(["user", message]);
            waiting.remove();
            add("bot", event.reply);
            return;
          }
          reply += event.text;
          waiting.replaceChildren();
          render(waiting, reply);
          log.scrollTop = log.scrollHeight;
        }
      }
      fail("The reply was interrupted. Please try again.");
    }
  }

  const open = (yes) => {
    panel.hidden = !yes;
    launch.hidden = yes;
    (yes ? input : launch).focus();
    if (yes) log.scrollTop = log.scrollHeight;
  };
  launch.onclick = () => open(true);
  $("header button").onclick = () => open(false);
  panel.addEventListener("keydown", (event) => event.key === "Escape" && open(false));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    submit();
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      submit();
    }
  });

  start();
  document.body.append(host);
})();
