function activateLight(color) {
  ['red', 'yellow', 'green'].forEach(c => {
    document.getElementById(c).classList.remove('on');
  });
  document.getElementById(color).classList.add('on');
}

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const color = this.getAttribute('data-color');
    activateLight(color);
  });
});

// Optionally, start with red on
activateLight('red');