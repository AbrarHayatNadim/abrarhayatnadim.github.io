/* Owner sign-in settings. Only a salted PBKDF2-SHA256 hash is stored here, never the password.
   To set or change the password, open make-password-hash.html on your own computer and paste its output below. */
window.AUTH_CONFIG = {
  email: "abrarnadim247@gmail.com",
  iterations: 600000,
  salt: "+rBs1HpcFSHl8ylVCnY0dQ==",   // base64, filled in from make-password-hash.html
  hash: "l1GZK+cSlAldZy5YvtVrgGWfqacWHfb4Hg68z+pL3U0="    // base64, filled in from make-password-hash.html
};
