/* Owner sign-in settings. Only a salted PBKDF2-SHA256 hash is stored here, never the password.
   To set or change the password, open make-password-hash.html on your own computer and paste its output below. */
window.AUTH_CONFIG = {
  email: "abrarnadim247@gmail.com",
  iterations: 600000,
  salt: "",   // base64, filled in from make-password-hash.html
  hash: ""    // base64, filled in from make-password-hash.html
};
