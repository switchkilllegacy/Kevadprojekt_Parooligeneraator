document.getElementById('length').addEventListener('input', function () {
  document.getElementById('length-val').textContent = this.value;
});

function generatePassword() {
  var length = parseInt(document.getElementById('length').value);
  var lowercase = document.getElementById('lowercase').checked;
  var uppercase = document.getElementById('uppercase').checked;
  var numbers = document.getElementById('numbers').checked;
  var symbols = document.getElementById('symbols').checked;

  // Koostame tähemärkide valiku
  var pool = '';
  if (lowercase) pool += 'abcdefghijklmnopqrstuvwxyz';
  if (uppercase) pool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (numbers) pool += '0123456789';
  if (symbols) pool += '!@#$%^&*()_+-=[]{}';

  // Varulahendus juhuks, kui ühtegi valikut pole märgitud
  if (pool === '') pool = 'abcdefghijklmnopqrstuvwxyz';

  // Genereerime parooli
  var password = '';
  for (var i = 0; i < length; i++) {
    password += pool[Math.floor(Math.random() * pool.length)];
  }

  document.getElementById('result').textContent = password;
  document.getElementById('strength').textContent =
    'Tugevus: ' + getStrength(password);
  document.getElementById('result-box').style.display = 'block';
}

function getStrength(password) {
  // Subjektiivselt objekiivne hindamissüsteem
  var score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score += 2;

  if (score <= 2) return 'Nõrk';
  if (score <= 4) return 'Keskmine';
  return 'Tugev';
}

function copyPassword() {
  var password = document.getElementById('result').textContent;
  navigator.clipboard.writeText(password).then(function () {
    alert('Kopeeritud!');
  });
}
