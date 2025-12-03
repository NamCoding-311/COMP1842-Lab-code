<template>
  <div class="page">
    <h1>Multiple Choice Quiz</h1>

    <div v-if="!loaded" class="loading">Loading quiz...</div>

    <div v-else class="quiz-card">
      <div class="header">
        <div class="progress">{{ currentIndex + 1 }} / {{ total }}</div>
        <div class="dir">{{ directionLabel }}</div>
      </div>

      <div class="question">
        <div class="prompt">{{ currentPrompt }}</div>
        <div class="hint">Choose the correct translation</div>
      </div>

      <div class="choices">
        <button
          v-for="(choice, i) in currentChoices"
          :key="i"
          class="choice"
          :class="{
            correct: showResult && choice === correctAnswer,
            wrong: showResult && choice === selected && choice !== correctAnswer
          }"
          :disabled="showResult"
          @click="choose(choice)"
        >
          {{ choice }}
        </button>
      </div>

      <div class="result-note" v-if="showResult">
        <span v-if="selected === correctAnswer" class="ok">Correct ✓</span>
        <span v-else class="bad">Wrong ✗</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const loaded = ref(false);
const direction = ref("de-en");
const questions = ref([]);
const total = ref(0);
const quizQuestions = ref([]);

const currentIndex = ref(0);
const selected = ref(null);
const showResult = ref(false);
const answers = ref([]);

function loadQuiz() {
  const raw = sessionStorage.getItem("quiz_data");
  if (!raw) return false;

  const data = JSON.parse(raw);
  direction.value = data.direction;
  questions.value = data.questions;
  quizQuestions.value = data.questions;
  total.value = data.count;

  return true;
}

const directionLabel = computed(() =>
  direction.value === "de-en" ? "German → English" : "English → German"
);

const currentPrompt = computed(() => {
  const q = quizQuestions.value[currentIndex.value];
  return direction.value === "de-en" ? q.de : q.en;
});

const correctAnswer = computed(() => {
  const q = quizQuestions.value[currentIndex.value];
  return direction.value === "de-en" ? q.en : q.de;
});

// tạo 4 lựa chọn
const currentChoices = computed(() => {
  const correct = correctAnswer.value;
  const pool = questions.value
    .map(q => (direction.value === "de-en" ? q.en : q.de))
    .filter(x => x && x !== correct);

  const wrongs = pool.sort(() => Math.random() - 0.5).slice(0, 3);
  return [...wrongs, correct].sort(() => Math.random() - 0.5);
});

function choose(c) {
  selected.value = c;
  showResult.value = true;

  answers.value.push({
    prompt: currentPrompt.value,
    expected: correctAnswer.value,
    answer: c,
    correct: c === correctAnswer.value
  });

  setTimeout(() => {
    showResult.value = false;
    selected.value = null;

    if (currentIndex.value + 1 < total.value) {
      currentIndex.value++;
    } else {
      finishQuiz();
    }
  }, 900);
}

function finishQuiz() {
  sessionStorage.setItem(
    "quiz_result",
    JSON.stringify({
      total: total.value,
      correct: answers.value.filter(a => a.correct).length,
      answers: answers.value,
      direction: direction.value
    })
  );

  router.push("/quiz/result");
}

onMounted(() => {
  if (!loadQuiz()) {
    router.push("/quiz");
    return;
  }
  loaded.value = true;
});
</script>

<style scoped>
.page {
  max-width: 900px;
  margin: 40px auto;
  text-align: center;
}

.quiz-card {
  background: white;
  padding: 28px;
  border-radius: 14px;
  min-width: 520px;
  margin: auto;
  box-shadow: 0 8px 28px rgba(0,0,0,0.08);
}

.header {
  display: flex;
  justify-content: space-between;
  font-weight: bold;
  margin-bottom: 16px;
}

.question .prompt {
  font-size: 30px;
  font-weight: bold;
}

.hint {
  color: #777;
  font-size: 13px;
  margin-top: 5px;
}

.choices {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 18px;
}

.choice {
  padding: 12px;
  border-radius: 10px;
  background: #e9ecef;
  border: none;
  font-size: 16px;
  cursor: pointer;
  transition: 0.2s;
}

.choice:hover {
  background: #dce1e6;
}

.choice.correct {
  background: #2ecc71 !important;
  color: white;
}

.choice.wrong {
  background: #e74c3c !important;
  color: white;
}

.result-note {
  margin-top: 14px;
  font-size: 18px;
  font-weight: bold;
}

.ok {
  color: #2ecc71;
}

.bad {
  color: #e74c3c;
}
</style>
