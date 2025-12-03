<template>
  <div class="page">
    <h1>Multiple Choice Quiz</h1>

    <div v-if="!loaded" class="loading">Loading...</div>

    <div v-else class="result-card">
      <h3>Quiz Results</h3>

      <div class="score-wrap">
        <div class="circle">
          <div class="num">{{ result.correct }}</div>
          <div class="of">/ {{ result.total }}</div>
        </div>
        <div class="percent">{{ percent }}%</div>
      </div>

      <h4>Incorrect Answers:</h4>

      <div v-if="incorrect.length === 0" class="all-good">All correct! 🎉</div>

      <div v-else class="incorrect-list">
        <div
          class="incorrect-item"
          v-for="(q, i) in incorrect"
          :key="i"
        >
          <div class="left">
            <strong>{{ q.prompt }}</strong>
            <small class="dir">{{ result.direction === 'de-en' ? "DE → EN" : "EN → DE" }}</small>
          </div>
          <div class="right">
            <div>Your answer: <span class="bad">{{ q.answer }}</span></div>
            <div>Correct: <span class="good">{{ q.expected }}</span></div>
          </div>
        </div>
      </div>

      <div class="actions">
        <button class="btn" @click="restart">⟲ Take Another Quiz</button>
        <button class="btn ghost" @click="backWords">🏠 Back to Words</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const loaded = ref(false);
const result = ref({ total: 0, correct: 0, answers: [] });

onMounted(() => {
  const raw = sessionStorage.getItem("quiz_result");
  if (!raw) {
    router.push("/quiz");
    return;
  }
  result.value = JSON.parse(raw);
  loaded.value = true;
});

const percent = computed(() =>
  result.value.total ? Math.round((result.value.correct / result.value.total) * 100) : 0
);

const incorrect = computed(() => result.value.answers.filter(a => !a.correct));

function restart() {
  sessionStorage.removeItem("quiz_data");
  sessionStorage.removeItem("quiz_result");
  router.push("/quiz");
}

function backWords() {
  router.push("/words");
}
</script>

<style scoped>
.page {
  max-width: 900px;
  margin: 40px auto;
  text-align: center;
}

.result-card {
  background: white;
  padding: 26px;
  border-radius: 14px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.08);
}

.score-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.circle {
  width: 130px;
  height: 130px;
  background: #fdeaea;
  border: 6px solid #f28b82;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}

.num {
  font-size: 34px;
  font-weight: bold;
  color: #d9534f;
}

.of {
  font-size: 14px;
  color: #a94442;
}

.percent {
  margin-top: 10px;
  font-size: 18px;
  color: #333;
}

.incorrect-list {
  margin-top: 20px;
  text-align: left;
}

.incorrect-item {
  background: #ffecec;
  padding: 12px;
  border-radius: 10px;
  margin-bottom: 12px;
  display: flex;
  justify-content: space-between;
}

.bad {
  color: #d9534f;
  font-weight: bold;
}

.good {
  color: #28a745;
  font-weight: bold;
}

.actions {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  gap: 12px;
}

.btn {
  background: #6c757d;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 10px;
  cursor: pointer;
}

.btn.ghost {
  background: white;
  color: black;
  border: 1px solid #ccc;
}
</style>
