const logo = document.getElementById('logo');
const opcje = document.querySelectorAll('input[name="kolor"]');
console.log("hello");
for (let i = 0; i < opcje.length; i++) {
  opcje[i].addEventListener('change', function () {
    logo.style.backgroundColor = this.value;
  });
}
