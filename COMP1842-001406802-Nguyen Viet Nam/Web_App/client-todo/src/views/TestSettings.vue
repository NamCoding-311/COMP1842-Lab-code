<template>
  <div class="page">
    <h1>Vocabulary Test</h1>

    <div class="card settings-card">
      <h3>Test Settings</h3>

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
        <label class="label">How many words would you like to test?</label>
        <div class="btn-row">
          <button :class="{ active: count === 5 }" @click="count = 5">5 words</button>
          <button :class="{ active: count === 10 }" @click="count = 10">10 words</button>
          <button :class="{ active: count === 15 }" @click="count = 15">15 words</button>
        </div>
      </div>

      <div class="section">
        <button class="start-btn" @click="startTest">▶ Start Test</button>
      </div>

      <div v-if="loading" class="loading">Loading words...</div>
      <div v-if="error" class="error">{{ error }}</div>
    </div>
  </div>
</template>

<script setup>
// ======================================================================
// TestSettings.vue
// Trang này cho người dùng chọn:
//  - Hướng dịch (DE → EN hoặc EN → DE)
//  - Số lượng câu hỏi (5 / 10 / 15)
//
// Sau khi chọn → gọi API lấy toàn bộ vocabs → lấy ngẫu nhiên N câu
// → Lưu vào sessionStorage → điều hướng sang trang làm bài /test/run
// ======================================================================

import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// State UI
const direction = ref("de-en"); // mặc định
const count = ref(10);          // mặc định
const loading = ref(false);
const error = ref("");

// Hàm lấy N phần tử ngẫu nhiên từ mảng (Fisher-Yates Shuffle)
function sample(arr, n) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

async function startTest() {
  loading.value = true;
  error.value = "";

  try {
    const res = await fetch("http://localhost:3000/api/vocabs");
    const data = await res.json();

    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("API không trả dữ liệu hợp lệ.");
    }

    // Chuẩn hoá để đảm bảo có en + de
    const cleaned = data.map(v => ({
      id: v._id,
      en: v.english,
      de: v.german
    })).filter(v => v.en && v.de);

    const selected = sample(cleaned, Math.min(count.value, cleaned.length));

    // Lưu vào sessionStorage
    sessionStorage.setItem("vocab_test_data", JSON.stringify({
      direction: direction.value,
      questions: selected,
      count: selected.length
    }));

    router.push("/test/run");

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
  padding: 28px;
  border-radius: 14px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.06);
  display: inline-block;
  min-width: 520px;
}
.section {
  margin: 18px 0;
}
.label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
}
.btn-row button {
  margin: 6px;
  padding: 10px 18px;
  border-radius: 10px;
  border: 1px solid #cfd6dd;
  background: white;
  cursor: pointer;
  transition: 0.2s;
}
.btn-row button.active {
  background: #2b7be9;
  color: white;
  border-color: #2b7be9;
}
.start-btn {
  background: #2ecc71;
  padding: 12px 22px;
  border-radius: 10px;
  border: none;
  color: white;
  font-size: 16px;
  cursor: pointer;
}
.loading { margin-top: 10px; color: #666; }
.error { margin-top: 10px; color: red; }
</style>
