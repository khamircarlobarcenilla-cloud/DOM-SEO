function changeText() {
  const para = document.getElementById('myParagraph');
  para.textContent = 'Gaming challenges my mind, and free diving helps me relax and connect with nature.';
}

function addListItem() {
  const ul = document.getElementById('myList');
  const li = document.createElement('li');
  li.textContent = 'Coral Watching Helps me relax';
  ul.appendChild(li);
}

function removeElement() {
  const ul = document.getElementById('myList');
  if (ul.lastElementChild) {
    ul.removeChild(ul.lastElementChild);
  }
}