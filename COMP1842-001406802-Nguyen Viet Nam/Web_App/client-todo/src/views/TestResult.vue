<template>
  <div class="page">
    <h1>Vocabulary Test</h1>

    <div v-if="!loaded" class="loading">Loading result...</div>

    <div v-else class="result-card">
      <h2>Your Score: {{ result.correct }} / {{ result.total }}</h2>

      <div v-if="incorrect.length">
        <h3>Incorrect Answers:</h3>

        <div class="list">
          <div class="item" v-for="(a,i) in incorrect" :key="i">
            <div class="left">
              <strong>{{ a.prompt }}</strong>
            </div>
            <div class="right">
              <div>Your answer: {{ a.answer }}</div>
              <div>Correct answer: {{ a.expected }}</div>
            </div>
          </div>
        </div>
      </div>

      <div v-else>
        <h3>Perfect! All Answers Correct ✓</h3>
      </div>

      <button class="restart" @click="restart">⟲ Start New Test</button>
    </div>
  </div>
</template>

<script setup>
// ======================================================================
// TestResult.vue
// Hiển thị điểm, danh sách câu sai.
// ======================================================================

import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const loaded = ref(false);
const result = ref({ total:0, correct:0, answers:[] });

onMounted(() => {
  const raw = sessionStorage.getItem("vocab_test_result");
  if (!raw) {
    router.push("/test");
    return;
  }
  result.value = JSON.parse(raw);
  loaded.value = true;
});

// Câu sai
const incorrect = computed(() =>
  result.value.answers.filter(a => !a.correct)
);

function restart() {
  sessionStorage.removeItem("vocab_test_data");
  sessionStorage.removeItem("vocab_test_result");
  router.push("/test");
}
</script>

<style scoped>
.page { max-width:900px; margin:40px auto; text-align:center; }

.result-card {
  background:white;
  padding:28px;
  border-radius:14px;
  box-shadow:0 8px 30px rgba(0,0,0,0.06);
  min-width:520px;
  margin:auto;
}

.list { margin-top:14px; }
.item {
  background:#ffecec;
  border-left:6px solid #ff6b6b;
  padding:12px;
  display:flex;
  justify-content:space-between;
  margin-bottom:10px;
  border-radius:8px;
}
.restart {
  margin-top:20px;
  padding:10px 20px;
  background:#777;
  color:white;
  border:none;
  border-radius:10px;
  cursor:pointer;
}
.loading { color:#777; }
</style>
