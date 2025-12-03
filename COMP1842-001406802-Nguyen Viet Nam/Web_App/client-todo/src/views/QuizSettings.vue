<template>
  <div class="page">
    <h1>Multiple Choice Quiz</h1>

    <div class="settings-card">
      <h3>Quiz Settings</h3>

      <!-- Chọn hướng dịch -->
      <div class="section">
        <label class="label">Translation Direction:</label>
        <div class="btn-row">
          <button :class="{ active: direction === 'de-en' }"
                  @click="direction = 'de-en'">
            German → English
          </button>

          <button :class="{ active: direction === 'en-de' }"
                  @click="direction = 'en-de'">
            English → German
          </button>
        </div>
      </div>

      <!-- Chọn số câu -->
      <div class="section">
        <label class="label">How many questions?</label>
        <div class="btn-row">
          <button :class="{ active: count === 5 }" @click="count = 5">5 questions</button>
          <button :class="{ active: count === 10 }" @click="count = 10">10 questions</button>
          <button :class="{ active: count === 15 }" @click="count = 15">15 questions</button>
        </div>
      </div>

      <div class="section">
        <button class="start-btn" @click="startQuiz">▶ Start Quiz</button>
      </div>

      <div v-if="loading" class="loading">Loading words...</div>
      <div v-if="error" class="error">{{ error }}</div>
    </div>
  </div>
</template>

<script setup>
// Trang chọn số câu và hướng dịch quiz
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const direction = ref("de-en");
const count = ref(10);
const loading = ref(false);
const error = ref("");

// Hàm lấy ngẫu nhiên N từ
function sample(arr, n) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

async function startQuiz() {
  loading.value = true;
  error.value = "";

  try {
    const res = await fetch("http://localhost:3000/api/vocabs");
    const data = await res.json();

    const pool = data
      .map(v => ({
        id: v._id,
        en: v.english,
        de: v.german
      }))
      .filter(v => v.en && v.de);

    const chosen = sample(pool, Math.min(count.value, pool.length));

    sessionStorage.setItem("quiz_data", JSON.stringify({
      direction: direction.value,
      count: chosen.length,
      questions: chosen
    }));

    router.push("/quiz/run");
  } catch (err) {
    error.value = err.message;
  }

  loading.value = false;
}
</script>

<style scoped>
.page {
  max-width: 900px;
  margin: 40px auto;
  text-align: center;
}

.settings-card {
  background: white;
  padding: 26px;
  border-radius: 14px;
  display: inline-block;
  min-width: 560px;
  box-shadow: 0 8px 28px rgba(0,0,0,0.08);
}

.section {
  margin: 18px 0;
}

.label {
  font-weight: bold;
  display: block;
  margin-bottom: 6px;
}

.btn-row button {
  margin: 5px;
  padding: 10px 18px;
  border-radius: 10px;
  border: 1px solid #cfd1d5;
  background: white;
  cursor: pointer;
  transition: 0.2s;
}

.btn-row button.active {
  background: #2b7be9;
  color: white;
  border-color: #2b7be9;
  box-shadow: 0 4px 12px rgba(43,123,233,0.4);
}

.start-btn {
  padding: 12px 22px;
  font-size: 16px;
  background: #2ecc71;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}

.loading {
  margin-top: 10px;
  color: #666;
}

.error {
  margin-top: 10px;
  color: red;
}
</style>
