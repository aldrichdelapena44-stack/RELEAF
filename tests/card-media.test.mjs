import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('Educational overview cards use consistent, uncropped image frames', () => {
  const css = readFileSync(new URL('../css/components/cards.css', import.meta.url), 'utf8');
  assert.match(css, /FA-R4\.8\.1 - CONSISTENT EDUCATIONAL CARD IMAGE PRESENTATION/);
  assert.match(css, /object-fit:\s*contain/);
  assert.match(css, /object-position:\s*center/);
  assert.match(css, /aspect-ratio:\s*4\s*\/\s*3/);
  assert.match(css, /max-height:\s*190px/);
});

test('Educational overview image sizing adapts for tablet and small screens', () => {
  const css = readFileSync(new URL('../css/components/cards.css', import.meta.url), 'utf8');
  assert.match(css, /@media\s*\(max-width:\s*700px\)/);
  assert.match(css, /@media\s*\(max-width:\s*420px\)/);
  assert.match(css, /max-height:\s*160px/);
  assert.match(css, /max-height:\s*142px/);
});

test('Card refinement does not apply destructive image blending or filters', () => {
  const css = readFileSync(new URL('../css/components/cards.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /mix-blend-mode\s*:/);
  assert.doesNotMatch(css, /filter:\s*grayscale/);
});