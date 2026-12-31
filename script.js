let isLogin = true;

function toggleForm() {
  isLogin = !isLogin;

  document.getElementById("formTitle").innerText = isLogin ? "Login" : "Sign Up";
  document.getElementById("name").classList.toggle("hidden");
  document.getElementById("switchText").innerText =
    isLogin ? "Don't have an account?" : "Already have an account?";
  document.querySelector(".switch a").innerText = isLogin ? "Sign up" : "Login";

  document.getElementById("error").innerText = "";
}

function togglePassword() {
  const pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
}

const toHex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");

// Only a salted hash is saved, never the password itself
async function hashPassword(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: 600000 }, key, 256);
  return toHex(bits);
}

async function handleAuth() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (!email || !password || (!isLogin && !name)) {
    error.innerText = "All fields are required!";
    return;
  }

  if (!isLogin) {
    const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await hashPassword(password, salt);
    localStorage.setItem("user", JSON.stringify({ name, email, salt, hash }));
    document.getElementById("password").value = "";
    alert("Signup successful! Please login.");
    toggleForm();
    return;
  }

  const user = JSON.parse(localStorage.getItem("user"));

  if (user && !user.hash) {
    // Saved by an older version that kept the password as plain text
    localStorage.removeItem("user");
    error.innerText = "Please sign up again.";
    return;
  }

  if (user && user.email === email && (await hashPassword(password, user.salt)) === user.hash) {
    sessionStorage.setItem("loggedIn", "yes");
    window.location.href = "pages/dashboard.html";
  } else {
    error.innerText = "Invalid email or password!";
  }
}
