<template>
  <div class="page">
    <div class="card">
      <h2>Add New Word</h2>

      <!-- English -->
      <label>English</label>
      <div class="input-group">
        <img src="https://flagcdn.com/24x18/gb.png" class="flag-icon" />
        <input v-model="english" placeholder="Enter English word..." />
      </div>

      <!-- German -->
      <label>German</label>
      <div class="input-group">
        <img src="https://flagcdn.com/24x18/de.png" class="flag-icon" />
        <input v-model="german" placeholder="Enter German word..." />
      </div>

      <button class="save-btn" @click="saveWord">Save Word</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"

const english = ref("")
const german = ref("")

async function saveWord() {
  if (!english.value.trim() || !german.value.trim()) {
    alert("Please enter both words.")
    return
  }

  await fetch("http://localhost:3000/api/vocabs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      english: english.value,
      german: german.value
    })
  })

  english.value = ""
  german.value = ""

  alert("Word saved!")
}
</script>

<style scoped>
.page {
  display: flex;
  justify-content: center;
  margin-top: 80px;
}

.card {
  width: 520px;
  padding: 32px;
  background: white;
  border-radius: 14px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}

h2 {
  text-align: center;
  margin-bottom: 24px;
}

label {
  font-weight: 600;
  margin-top: 16px;
  display: block;
}

.input-group {
  display: flex;
  align-items: center;
  border: 1px solid #d0d7de;
  border-radius: 10px;
  padding: 6px 10px;
  margin-top: 6px;
}

.flag-icon {
  width: 24px;
  height: 18px;
  border-radius: 4px;
  margin-right: 10px;
}

input {
  border: none;
  outline: none;
  flex: 1;
  padding: 10px 4px;
  font-size: 15px;
}

.save-btn {
  width: 100%;
  background: #2ecc71;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 10px;
  margin-top: 22px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.2s;
}

.save-btn:hover {
  background: #27ae60;
}
</style>
