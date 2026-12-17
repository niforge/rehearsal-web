export function renderTally(root, start = 0) {
  let count = start;
  root.innerHTML = `
    <h1>Tally</h1>
    <p id="count">${count}</p>
    <button id="add" type="button">Add one</button>
  `;
  const shown = root.querySelector('#count');
  root.querySelector('#add').addEventListener('click', () => {
    count += 1;
    shown.textContent = String(count);
  });
}
