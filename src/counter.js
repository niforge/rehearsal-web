export function renderTally(root, start = 0) {
  let count = start;
  root.innerHTML = `
    <h1>Tally</h1>
    <p id="count">${count}</p>
    <button id="add" type="button">Add one</button>
    <button id="reset" type="button">Reset</button>
  `;
  const shown = root.querySelector('#count');
  root.querySelector('#add').addEventListener('click', () => {
    count += 1;
    shown.textContent = String(count);
  });
  // Reset always returns to 0, not to `start`, as the issue asks.
  root.querySelector('#reset').addEventListener('click', () => {
    count = 0;
    shown.textContent = String(count);
  });
}
