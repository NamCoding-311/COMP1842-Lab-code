<template>
  <div class="page">
    <h1>Vocabulary Test</h1>

    <div v-if="!loaded" class="loading">Loading test...</div>

    <div v-else class="test-card">

      <!-- Header -->
      <div class="header">
        <div class="dir">{{ directionLabel }}</div>
        <div class="progress">Question {{ index + 1 }} / {{ total }}</div>
      </div>

      <!-- Prompt -->
      <div class="prompt">
        <div class="word">{{ promptText }}</div>
        <div class="hint">Type the translation below then press Enter</div>
      </div>

      <form @submit.prevent="submitAnswer">
        <input v-model="input"
              class="answer-input"
              autocomplete="off"
              autofocus />

        <div class="btn-row">
          <button type="submit" class="btn submit">Submit</button>
          <button type="button" class="btn skip" @click="skip">Skip</button>
        </div>
      </form>

      <div class="feedback" v-if="feedback">{{ feedback }}</div>

    </div>
  </div>
</template>

<script setup>
// ======================================================================
// TestView.vue
// Trang này hiển thị từng câu hỏi,
// người dùng nhập đáp án, skip, và tiến tới câu tiếp theo.
// Khi hết → lưu kết quả và chuyển sang TestResult.vue
// ======================================================================

import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const loaded = ref(false);
const direction = ref("de-en");
const questions = ref([]);
const total = ref(0);
const index = ref(0);
const input = ref("");
const feedback = ref("");
const answers = ref([]);

// Đọc dữ liệu test lưu từ TestSettings.vue
function loadTest() {
  const raw = sessionStorage.getItem("vocab_test_data");
  if (!raw) return false;

  const test = JSON.parse(raw);
  direction.value = test.direction;
  questions.value = test.questions;
  total.value = test.count;
  return true;
}

// label hiển thị
const directionLabel = computed(() =>
  direction.value === "de-en" ? "German → English" : "English → German"
);

// Lấy từ cần hiển thị
const promptText = computed(() => {
  const q = questions.value[index.value];
  return direction.value === "de-en" ? q.de : q.en;
});

// Lấy đáp án đúng
const expectedText = computed(() => {
  const q = questions.value[index.value];
  return direction.value === "de-en" ? q.en : q.de;
});

// So sánh EXACT (yêu cầu A & C)
function isCorrect(user, expected) {
  return user.trim().toLowerCase() === expected.trim().toLowerCase();
}

function submitAnswer() {
  const ans = input.value.trim();
  const exp = expectedText.value;

  const correct = ans !== "" && isCorrect(ans, exp);

  answers.value.push({
    prompt: promptText.value,
    expected: exp,
    answer: ans === "" ? "Skipped" : ans,
    correct: correct
  });

  feedback.value = correct ? "Correct ✓" : "Incorrect ✗";
  input.value = "";

  setTimeout(() => {
    feedback.value = "";
    next();
  }, 500);
}

function skip() {
  answers.value.push({
    prompt: promptText.value,
    expected: expectedText.value,
    answer: "Skipped",
    correct: false
  });
  input.value = "";
  next();
}

function next() {
  if (index.value + 1 < total.value) {
    index.value++;
  } else {
    finish();
  }
}

function finish() {
  sessionStorage.setItem("vocab_test_result", JSON.stringify({
    direction: direction.value,
    total: total.value,
    correct: answers.value.filter(a => a.correct).length,
    answers: answers.value
  }));

  router.push("/test/result");
}

onMounted(() => {
  if (!loadTest()) {
    router.push("/test");
    return;
  }
  loaded.value = true;
});
</script>

<style scoped>
.page { max-width:900px; margin:40px auto; text-align:center; }

.test-card {
  background:white;
  padding:28px;
  border-radius:14px;
  box-shadow:0 8px 30px rgba(0,0,0,0.06);
  min-width:520px;
  margin:auto;
}
.header {
  display:flex;
  justify-content:space-between;
  margin-bottom:18px;
  font-weight:600;
}
.word { font-size:28px; font-weight:700; margin-bottom:6px; }
.hint { font-size:13px; color:#747474; }

.answer-input {
  width:80%;
  padding:12px;
  border-radius:10px;
  border:1px solid #d0d7de;
  margin-top:10px;
  font-size:16px;
}

.btn-row { margin-top:12px; display:flex; justify-content:center; gap:10px; }
.btn {
  padding:10px 18px;
  border-radius:10px;
  border:none;
  cursor:pointer;
}
.submit { background:#2b7be9; color:white; }
.skip { background:#ddd; }

.feedback { margin-top:10px; font-weight:700; }
</style>
