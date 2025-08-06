function generatePassword() {
  const PasswordLength = 18;
  const characterSet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=';
  let password = '';

  for (let i = 0; i < PasswordLength; i++) {
    const randomIndex = Math.floor(Math.random() * characterSet.length);
    password += characterSet.charAt(randomIndex);
  };

  document.getElementById('password').value = password;
  document.getElementById('Reset').value = password;
};


function resetPassword() {
  document.getElementById("Password").value = "";
}


Task Manager 