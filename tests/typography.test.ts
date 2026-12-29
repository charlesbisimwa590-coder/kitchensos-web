import assert from 'node:assert/strict';
import { test } from 'node:test';
import { frenchText, transformBodyText } from '../src/lib/typography.ts';

test('espaces insécables avant la ponctuation double et dans les guillemets', () => {
  assert.equal(frenchText('Prêt ? Oui : « cup » !'), 'Prêt\u00a0? Oui\u00a0: «\u00a0cup\u00a0»\u00a0!');
});
test('apostrophes brutes et échappées', () => {
  assert.equal(frenchText("l'œuf d&#39;abord"), 'l’œuf d’abord');
});
test('nombre et unité restent ensemble, sans toucher aux mots', () => {
  assert.equal(frenchText('120 g de farine, 350 °F, 2 grands bols'), '120\u00a0g de farine, 350\u00a0°F, 2 grands bols');
});
test('les entités, adresses et balises ne sont pas modifiées', () => {
  assert.equal(frenchText('sel &amp; poivre, 10:30'), 'sel &amp; poivre, 10:30');
  const html = `<head><title>a ?</title></head><body><a title="l'a ?">l'a ?</a><script>if (a ? 'b' : 'c')</script></body>`;
  assert.equal(transformBodyText(html, frenchText), `<head><title>a ?</title></head><body><a title="l'a ?">l’a\u00a0?</a><script>if (a ? 'b' : 'c')</script></body>`);
});
