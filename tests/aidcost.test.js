// Formúlublað HAG103G (src/courses/aids, views/aids.js): á lokaprófinu eru engin hjálpargögn, svo dæmi sem er
// svarað með blaðið opið gefur hálft stig, telst eins og „Gisk“ í matinu og kemur aftur á morgun. Gildir á
// Æfingu (views/player.js) og í prófum á tíma (engine/exam.js), ekki í blandaðri upprifjun.

import { describe, it, expect, beforeEach } from 'vitest';
import { byId } from './helpers.js';
import { createPlayer } from '../src/views/player.js';
import { entriesOf, instantiate } from '../src/engine/practice.js';
import { createStore, memoryBackend, fresh } from '../src/store/store.js';
import { recordAnswer, DAY } from '../src/engine/review.js';
import { known } from '../src/engine/readiness.js';
import { buildExam, scoreExam, finishExam } from '../src/engine/exam.js';
import { withAids, aidsKey, aidCost, aidsOpen, closeAids } from '../src/views/aids.js';

const c = byId.hag103g;
const T = { key: 't', preventDefault() {} };

function player(aids = true) {
  const e = entriesOf(c).find(x => instantiate(c, x).type === 'mc');
  const item = instantiate(c, e);
  const store = createStore(memoryBackend());
  store.state.settings.prefs.confidence = false;
  const got = [];
  const p = createPlayer({ course: c, item, store, aids, redraw() {}, onDone: (s, ok) => got.push([s, ok]) });
  return { item, S: store.state, p, got, key: i => ({ key: String(i + 1), preventDefault() {} }) };
}

beforeEach(() => closeAids(c));

describe('formúlublað HAG103G kostar hálft stig', () => {
  it('blaðið: báðar síður, hálft stig, engin flipastika og sagt frá kostnaðinum', () => {
    expect(aidCost(c)).toBe(0.5);
    expect(aidCost(byId.hag108g)).toBe(null);
    aidsKey(T, c, () => {});
    const html = withAids(c, fresh(), '<p>dæmi</p>');
    expect(html).toMatch(/<img src="[^"]*hag103g-blad-1[^"]*\.png"/);
    expect(html).toMatch(/<img src="[^"]*hag103g-blad-2[^"]*\.png"/);
    expect(html).toContain('alt="Formúlublað HAG103G, bls. 2"');
    expect(html).toContain('gefur hálft stig');
    expect(html).not.toContain('data-aid-tab');
  });

  it('recordAnswer með aid: rétt telst rétt, hálft í stigum og matinu, aftur á morgun', () => {
    const S = fresh(), now = Date.UTC(2026, 11, 5);
    expect(recordAnswer(S, 'x:1', 1, { aid: 0.5, conf: 'viss', now })).toBe(true);
    expect(S.items['x:1']).toMatchObject({ n: 1, c: 0.5, streak: 1, conf: 'gisk', box: 1, due: now + DAY });
    expect(known(S.items['x:1'])).toBe(0.5);
    expect(recordAnswer(S, 'x:2', 0, { aid: 0.5, now })).toBe(false);
    expect(S.items['x:2']).toMatchObject({ c: 0, streak: 0, box: 1 });
  });

  it('Æfing: blaðið opið fyrir svar → hálft stig, áminning og engin „Ekki viss?“', () => {
    const { item, S, p, got, key } = player();
    expect(p.html()).not.toContain('Blaðið opið');
    aidsKey(T, c, () => {});
    expect(p.html()).toContain('Blaðið opið');
    aidsKey(T, c, () => {});                       // lokað aftur fyrir svar: kostar samt
    p.key(key(item.a));
    expect(got).toEqual([[0.5, true]]);
    expect(S.items[item.gid]).toMatchObject({ c: 0.5, conf: 'gisk', box: 1 });
    const h = p.html();
    expect(h).toContain('Rétt, en hálft stig');
    expect(h).not.toContain('data-act="unsure"');
  });

  it('Æfing: blaðið opnað eftir svar kostar ekkert', () => {
    const { item, S, p, got, key } = player();
    p.key(key(item.a));
    aidsKey(T, c, () => {});
    p.html();
    expect(got).toEqual([[1, true]]);
    expect(S.items[item.gid].c).toBe(1);
  });

  it('upprifjun (hýsill án blaðs) tekur ekkert af þótt blaðið sé opið á Æfingu', () => {
    aidsKey(T, c, () => {});
    expect(aidsOpen(c)).toBe(true);
    const { item, p, got, key } = player(false);
    p.html(); p.key(key(item.a));
    expect(got).toEqual([[1, true]]);
  });

  it('próf á tíma: spurning með blaðið opið gefur hálft stig og er skráð sem gisk', () => {
    const S = fresh(); const X = buildExam(c, 'mix', S); S.exams[c.id] = X;
    X.items.forEach((it, i) => { if (it.type === 'mc') X.ans[i] = it.a; });
    const i = X.items.findIndex(it => it.type === 'mc');
    X.aid = { [i]: true };
    const sc = scoreExam(c, X);
    expect(sc[i]).toMatchObject({ raw: 1, frac: 0.5, aid: true });
    expect(sc[i].pts).toBe(sc[i].max / 2);
    const j = X.items.findIndex((it, k) => k !== i && it.type === 'mc');
    expect(sc[j]).toMatchObject({ frac: 1, aid: false });
    const gid = X.items[i].gid;
    finishExam(S, c, X);
    expect(S.items[gid]).toMatchObject({ c: 0.5, streak: 1, conf: 'gisk', box: 1 });
  });
});
