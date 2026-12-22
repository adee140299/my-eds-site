export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('my-card-row');

    const [titleCell, descCell] = [...row.children];
    if (titleCell) titleCell.classList.add('my-card-title');
    if (descCell) descCell.classList.add('my-card-desc');
  });
}