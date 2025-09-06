
let loginForm = document.querySelector('.login-form-container');
document.querySelector('#login-btn').onclick = () => {
  loginForm.classList.toggle('active');
}
document.querySelector('#close-login-btn').onclick = () => {
  loginForm.classList.remove('active');
}

let registrationForm = document.querySelector('.registration-form-container');
document.querySelector('#registration-btn').onclick = () => {
  registrationForm.classList.toggle('active');
}
document.querySelector('#close-registration-btn').onclick = () => {
  registrationForm.classList.remove('active');
}

let forgotPasswordForm = document.querySelector('.forgot-password-container');
document.querySelector('#forgot-password-btn').onclick = () => {
  forgotPasswordForm.classList.toggle('active');
}
document.querySelector('#close-forgot-password-btn').onclick = () => {
  forgotPasswordForm.classList.remove('active');
}

function searchImg() {

  document.getElementById('imgContainer').innerHTML = "";

  var bookName = document.getElementById('bookName').value;

  fetchImages(bookName);
}


function fetchImages(bookName) {
  var folderPath = 'images/';

  var imgUrl = folderPath + bookName + '.jpg';

  var image = document.createElement('img');

  image.alt = bookName + 'Image';

  image.onerror = function () {
    document.getElementById('imgContainer').ineerText = 'BOOK NOT FOUND';
  }
  image.src = imgUrl;


  image.height = 300;
  image.width = 200;

  document.getElementById('imgContainer').appendChild(image);
}


