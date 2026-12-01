// Edit for video/tools/render.mjs. Use the public extension UI with only
// fictional transcripts. The local viewer picks up its normal IndexedDB data.
const origin = process.env.C5_RENDER_ORIGIN || 'http://127.0.0.1:5317';
const variant = process.env.C5_LOOP || 'search';
const films = {
  search: {
    query: 'trail map',
    captions: ['Search across your AI chats', 'Jump to the matching message'],
    chats: [
      ['chatgpt', 'Trail map for Alder Ridge', 'Use the north trail map. The footbridge is open.'],
      ['claude', 'Trail map for Willow Creek', 'The creek trail map shows two crossings.'],
      ['gemini', 'Trail map for Pine Lake', 'Bring the printed trail map for the lakeside detour.'],
    ],
    openMessage: true,
  },
  coding: {
    query: 'lazy load',
    captions: ['Search your coding sessions'],
    chats: [
      ['claude_code', 'Lazy load the settings panel', 'Load the settings panel when its tab opens.'],
      ['codex', 'Lazy load the route preview', 'Keep a placeholder until the route preview is ready.'],
    ],
  },
  'google-ai-mode': {
    query: 'train routes',
    captions: ['Search your AI Mode chats'],
    chats: [
      ['google_ai_mode', 'Train routes to the coast', 'The first train leaves Central at 08:20.'],
      ['google_ai_mode', 'Train routes for a weekend trip', 'Change at Willow Junction for the coastal line.'],
    ],
  },
};

const film = films[variant];
if (!film) throw new Error('Unknown install loop: ' + variant);

const corpus = film.chats.map(([platform, title, reply], index) => ({
  id: 'guide-demo-' + (index + 1),
  platform, title, ageDays: index + 1, preview: reply,
  messages: [['user', 'Help me with this plan.'], ['assistant', reply]],
}));
const searchUrl = origin + '/extension/search.html';
const viewerUrl = origin + '/extension/viewer.html';

export const meta = {
  slug: 'guide-install-' + variant,
  fps: 15,
  frames: { win: searchUrl },
  demo: { corpus, stats: { conversations: corpus.length, messages: corpus.length * 2 } },
};

export async function setup({ page, win }) {
  // The render stage and extension assets share a task-owned loopback server.
  // Block all off-machine requests before opening a transcript.
  await page.addStyleTag({ content: `
    #label { position: fixed; bottom: 24px; padding: 15px 30px; font-size: 68px;
      background: #13252e; backdrop-filter: none; box-shadow: none; }
  ` });
  await page.route('**/*', route =>
    route.request().url().startsWith(origin + '/') ? route.continue() : route.abort());
  if (film.openMessage) {
    // Let the real viewer initialise its schema in the render profile.
    await win.goto(viewerUrl + '?docId=seed');
    await win.getByText("This conversation isn't in your index yet").waitFor({ state: 'attached', timeout: 5000 });
    await win.evaluate(async ({ id, platform, title, messages }) => {
      const db = await new Promise((resolve, reject) => {
        const request = indexedDB.open('polycontext_db');
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      const now = Date.now() - 86400000;
      try {
        await new Promise((resolve, reject) => {
          const tx = db.transaction(['conversations', 'messages'], 'readwrite');
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
          tx.objectStore('conversations').put({
            docId: id, platform, title, kind: 'live', sourceId: id, url: '', baseUrl: '',
            createdAt: now, updatedAt: now, contentUpdatedAt: now, indexedAt: now, lastSeenAt: now,
            messageCount: messages.length,
          });
          messages.forEach(([role, text], index) => tx.objectStore('messages').put({
            msgKey: id + ':' + index, docId: id, messageId: String(index), msgIndex: index, role, text,
            formattedText: text, createdAt: now,
          }));
        });
      } finally {
        db.close();
      }
    }, corpus[0]);
    await win.goto(searchUrl);
  }
  await win.addStyleTag({ content: '.shell{visibility:hidden} html{scrollbar-width:none}' });
  await win.locator('input.search').waitFor({ state: 'attached', timeout: 5000 });
  // Frame the real palette tightly and enlarge its small labels for the
  // embedded player. These presentation overrides apply only to the capture.
  await win.locator('input.search').evaluate(input => {
    const style = document.createElement('style');
    style.textContent = `
      .backdrop { padding-top: 17px; background: #e8eff0; }
      .search { font-size: 22px; }
      .search-meta { margin-top: 4px; }
      .dictation-hint[hidden] { display: none; }
      .result-btn { padding-block: 6px; }
      .result-title { font-size: 19px !important; }
      .platform-pill { font-size: 16px; max-width: none; }
      .snippet { font-size: 15px; -webkit-line-clamp: 1; }
      .result-btn .meta { display: none; }
    `;
    input.getRootNode().append(style);
  });
}

export function build() {
  const type = [...film.query].map((_, index) => ({
    t: 0.45 + index * 0.075,
    run: ({ win }) => win.locator('input.search').fill(film.query.slice(0, index + 1), { timeout: 3000 }),
  }));
  const check = {
    t: 2.3,
    run: async ({ win }) => {
      for (const chat of corpus) {
        await win.getByRole('button', { name: 'Open ' + chat.title, exact: true }).waitFor({ timeout: 3500 });
      }
      console.log('Checked demo results for ' + variant);
    },
  };
  const open = {
    t: 4,
    run: async ({ win, page }) => {
      const name = 'Open saved copy of ' + corpus[0].title;
      await win.getByRole('button', { name, exact: true }).dispatchEvent('click', {}, { timeout: 3500 });
      if (!(await win.evaluate(() => window.__calls.includes('OPEN_RESULT')))) {
        throw new Error('The product did not request to open the selected result.');
      }
      const params = new URLSearchParams({ docId: corpus[0].id, msg: '1', q: film.query });
      await win.goto(viewerUrl + '?' + params);
      await win.locator('#viewer-transcript .bubble').last().waitFor({ timeout: 5000 });
      await win.addStyleTag({ content: 'html{scrollbar-width:none} #viewer-transcript .bubble{font-size:17px}' });
      // Keep the chat's header and both messages in view. The viewer smooth-
      // scrolls the matching message to the top, which leaves the frame mostly
      // empty, so let that scroll finish, then return to the top. The match
      // keeps its highlight.
      await win.evaluate(async () => {
        const scrollers = () => [document.scrollingElement, ...document.querySelectorAll('*')]
          .filter(el => el && el.scrollHeight > el.clientHeight + 1);
        const pos = () => scrollers().map(el => el.scrollTop).join(',');
        let last = pos(), stable = 0;
        for (let i = 0; i < 60 && stable < 5; i++) {
          await new Promise(r => setTimeout(r, 50));
          const now = pos();
          stable = now === last ? stable + 1 : 0;
          last = now;
        }
        document.documentElement.style.scrollBehavior = 'auto';
        for (const el of scrollers()) { el.style.scrollBehavior = 'auto'; el.scrollTop = 0; }
      });
      // scrollIntoView also scrolls the render stage around the embedded
      // window, so put the stage back too.
      await page.evaluate(() => {
        for (const el of [document.scrollingElement, ...document.querySelectorAll('*')]) {
          if (el && (el.scrollTop || el.scrollLeft)) { el.scrollTop = 0; el.scrollLeft = 0; }
        }
      });
      console.log('Checked saved transcript for ' + variant);
    },
  };
  return [{
    id: variant, dur: 7,
    keys: {
      'cam.x': [[0, 960]],
      'cam.y': [[0, 308], ...(film.openMessage ? [[3.99, 308], [4, 437]] : [])],
      'cam.s': [[0, 3.04], ...(film.openMessage ? [[3.99, 3.04], [4, 2.02]] : [])],
      'phone.o': [[0, 0]],
      'laptop.x': [[0, 360]], 'laptop.y': [[0, 92]], 'laptop.s': [[0, 1]], 'laptop.o': [[0, 1]],
      url: [[0, 'LLMnesia Search'], ...(film.openMessage ? [[4, 'LLMnesia Viewer']] : [])],
      'label.html': [[0, film.captions[0]], ...(film.openMessage ? [[4, film.captions[1]]] : [])],
      'label.o': [[0, 1]],
    },
    actions: [...type, check, ...(film.openMessage ? [open] : [])],
  }];
}
