import { describe, expect, it } from "vitest";
import type { Question } from "@/contracts/interview";
import { buildPaper, initialState, readStep, reduce, type InterviewAction, type InterviewState } from "./interview-state";

const questions: Question[] = ["problem", "goals", "scope"].map((topic) => ({
  id: topic,
  topic,
  topicLabel: topic,
  text: `${topic}?`,
  options: ["a", "b"].map((id) => ({ id, label: id, hint: id, preview: `${topic} ${id}` })),
}));

function play(actions: InterviewAction[], from: InterviewState = initialState) {
  return actions.reduce((state, action) => reduce(questions, state, action), from);
}

const answer = (optionId: string): InterviewAction[] => [
  { type: "pick", optionId },
  { type: "send", phase: "saving" },
  { type: "advance" },
];
const skip: InterviewAction[] = [{ type: "send", phase: "saving", skipped: true }, { type: "advance" }];

describe("wawancara", () => {
  it("mulai tanpa pilihan, jadi belum bisa lanjut", () => {
    const step = readStep(questions, initialState);
    expect(step).toMatchObject({ mode: "new", choice: null });
  });

  it("menyimpan jawaban lalu maju satu pertanyaan", () => {
    const state = play(answer("a"));
    expect(state).toMatchObject({ index: 1, reached: 1, phase: "idle" });
    expect(state.answers.problem).toEqual({ questionId: "problem", optionIds: ["a"], text: null, skipped: false });
  });

  it("mengetik jawaban sendiri membatalkan pilihan, dan spasi saja bukan jawaban", () => {
    const typed = play([{ type: "pick", optionId: "a" }, { type: "write", text: "Dipanggil perawat" }]);
    expect(readStep(questions, typed).choice).toEqual({ optionId: null, preview: "Dipanggil perawat" });
    expect(readStep(questions, play([{ type: "write", text: "   " }], typed)).choice).toBeNull();
  });

  it("memilih opsi tidak menghapus teks yang sudah diketik", () => {
    const state = play([{ type: "write", text: "Dipanggil perawat" }, { type: "pick", optionId: "b" }]);
    expect(readStep(questions, state)).toMatchObject({
      choice: { optionId: "b" },
      draft: { text: "Dipanggil perawat" },
    });
  });

  it("menandai jawaban lama yang diubah dan bisa membatalkannya", () => {
    const back = play([...answer("a"), { type: "back" }]);
    expect(readStep(questions, back).mode).toBe("answered");
    const changed = play([{ type: "pick", optionId: "b" }], back);
    expect(readStep(questions, changed).mode).toBe("changed");
    expect(readStep(questions, play([{ type: "restore" }], changed)).mode).toBe("answered");
  });

  it("mengubah jawaban lama tidak menghapus jawaban lain", () => {
    const state = play([...answer("a"), ...answer("a"), { type: "back" }, { type: "back" }, ...answer("b")]);
    expect(state).toMatchObject({ index: 1, reached: 2 });
    expect(state.answers.problem.optionIds).toEqual(["b"]);
    expect(state.answers.goals.optionIds).toEqual(["a"]);
  });

  it("mengenali pertanyaan yang dilewati saat dibuka lagi", () => {
    const state = play([...skip, { type: "back" }]);
    expect(readStep(questions, state)).toMatchObject({ mode: "skipped", choice: null });
  });

  it("tidak menyimpan pilihan yang belum dikirim saat maju", () => {
    const back = play([...skip, { type: "back" }]);
    const state = play([{ type: "pick", optionId: "a" }, { type: "restore" }, { type: "advance" }], back);
    expect(state.answers.problem.skipped).toBe(true);
    expect(play([{ type: "pick", optionId: "a" }, { type: "advance" }], back).answers.problem.skipped).toBe(true);
  });

  it("melewati pertanyaan yang sudah dijawab juga membuang pilihannya", () => {
    const state = play([...answer("a"), { type: "back" }, ...skip, { type: "back" }]);
    expect(readStep(questions, state)).toMatchObject({ mode: "skipped", choice: null });
  });

  it("menyimpan jawaban walau pertanyaan berikutnya gagal dimuat", () => {
    const state = play([{ type: "pick", optionId: "a" }, { type: "send", phase: "saving" }, { type: "fail" }]);
    expect(state).toMatchObject({ index: 0, phase: "failed" });
    expect(state.answers.problem.optionIds).toEqual(["a"]);
  });

  it("mencoba lagi dengan jawaban yang sudah tersimpan, termasuk kalau dilewati", () => {
    const failed = play([{ type: "send", phase: "saving", skipped: true }, { type: "fail" }]);
    const retried = play([{ type: "send", phase: "thinking" }], failed);
    expect(retried.pending).toMatchObject({ questionId: "problem", skipped: true });
  });

  it("mengirim pilihan terakhir setelah koneksi kembali", () => {
    const offline = play([
      { type: "pick", optionId: "a" },
      { type: "send", phase: "saving" },
      { type: "disconnect" },
      { type: "pick", optionId: "b" },
    ]);
    expect(offline.phase).toBe("offline");
    expect(offline.answers.problem).toBeUndefined();
    const sent = play([{ type: "send", phase: "saving" }, { type: "advance" }], offline);
    expect(sent.answers.problem.optionIds).toEqual(["b"]);
  });

  it("tetap melewati pertanyaan kalau koneksi putus saat Skip ditekan", () => {
    const state = play([
      { type: "send", phase: "saving", skipped: true },
      { type: "disconnect" },
      { type: "send", phase: "saving" },
      { type: "advance" },
    ]);
    expect(state.answers.problem.skipped).toBe(true);
  });

  it("berhenti di pertanyaan terakhir setelah semuanya terjawab", () => {
    const state = play([...answer("a"), ...answer("a"), ...answer("a")]);
    expect(state).toMatchObject({ index: 2, reached: 2, isFinished: true });
  });
});

describe("buildPaper", () => {
  it("menampilkan jawaban, topik yang dilewati, pilihan sekarang, dan sisanya", () => {
    const state = play([...answer("a"), ...skip, { type: "pick", optionId: "b" }]);
    expect(buildPaper(questions, state).map(({ status, text }) => [status, text])).toEqual([
      ["answered", "problem a"],
      ["skipped", null],
      ["current", "scope b"],
    ]);
    expect(buildPaper(questions, initialState).map(({ status }) => status)).toEqual(["pending", "pending", "pending"]);
  });
});
