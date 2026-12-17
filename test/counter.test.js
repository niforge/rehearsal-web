// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { renderTally } from '../src/counter.js';

describe('renderTally', () => {
  it('adds one on each click', () => {
    const root = document.createElement('div');
    renderTally(root);
    root.querySelector('#add').click();
    root.querySelector('#add').click();
    expect(root.querySelector('#count').textContent).toBe('2');
  });
});
