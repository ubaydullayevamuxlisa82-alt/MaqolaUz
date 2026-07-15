<template>
  <div class="auth-wrapper">
    <div class="auth-box">
      <h2>Create Account</h2>
      <p class="subtitle">Join our community</p>

      <input v-model="name" class="input-field" placeholder="Name">
      <input v-model="email" type="email" class="input-field" placeholder="Email">
      <input v-model="password" type="password" class="input-field" placeholder="Password">

      <button @click="signup" class="btn-auth">Register</button>

      <p v-if="error" class="error-msg">{{ error }}</p>

      <div class="auth-footer">
        <span>Already have an account?</span>
        <router-link to="/login" class="auth-link">Login</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { userStore } from "../utils/userStore.js";

const router = useRouter();
const name = ref("");
const email = ref("");
const password = ref("");
const error = ref("");

const signup = () => {
  error.value = "";

  if (!name.value || !email.value || !password.value) {
    error.value = "Barcha maydonlar to'ldirilishi shart";
    return;
  }

  try {
    userStore.register({ name: name.value, email: email.value, password: password.value });
    sessionStorage.setItem("loggedIn", "true");
    router.push("/home");
  } catch (e) {
    error.value = e.message;
  }
};
</script>

<style scoped>
.auth-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f0e5d8;
  background-image: url('https://www.transparenttextures.com/patterns/cream-paper.png');
}

.auth-box {
  background: rgba(255, 255, 255, 0.9);
  padding: 40px 35px;
  border-radius: 16px;
  box-shadow: 0 12px 30px rgba(0,0,0,0.2);
  width: 360px;
  text-align: center;
  color: #6b4c3b;
  font-family: 'Palatino Linotype', serif;
}

.auth-box h2 {
  font-size: 28px;
  margin-bottom: 8px;
  color: #a67c52;
}

.auth-box .subtitle {
  font-size: 14px;
  margin-bottom: 25px;
  color: #8b6f58;
}

.input-field {
  width: 100%;
  padding: 14px 16px;
  margin-bottom: 20px;
  border: 1px solid #d8c3a5;
  border-radius: 8px;
  background: rgba(255,255,255,0.6);
  color: #6b4c3b;
  font-size: 16px;
}

.input-field::placeholder {
  color: #a67c52;
}

.btn-auth {
  width: 100%;
  padding: 14px;
  background: linear-gradient(to right, #e0c097, #c9a66b);
  border: none;
  border-radius: 8px;
  color: #fff8e7;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-auth:hover {
  transform: scale(1.05);
}

.error-msg {
  margin-top: 12px;
  color: #ff6b6b;
  font-size: 14px;
}

.auth-footer {
  margin-top: 20px;
  font-size: 14px;
  color: #6b4c3b;
}

.auth-footer .auth-link {
  font-weight: bold;
  color: #a67c52;
  margin-left: 5px;
  text-decoration: underline;
}
</style>
