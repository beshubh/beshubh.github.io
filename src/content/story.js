// The story page is a write-ahead log, newest record first. Ops are
// BEGIN, INSERT, UPDATE, COMMIT and ABORT. Links in `body` use
// [text](href); a relative href (./?post=...) stays inside the site.
export const story = [
  { lsn: "0/000A", op: "BEGIN", at: "2026-08", title: "hamilton_db", body: [
    "Building a relational database in Rust. [hamilton.funlabs.systems](https://hamilton.funlabs.systems)",
    "Before it, CMU 15-445 in C++. 100/100 on every project.",
  ] },
  { lsn: "0/0009", op: "COMMIT", at: "2026-08", title: "LimeChat", body: ["Left after five years. SDE to Principal."] },
  { checkpoint: "limechat" },
  { lsn: "0/0008", op: "INSERT", at: "2025", title: "Voice AI", body: [
    "Started the voice AI product. **$600K+** across about ten enterprise deals.",
    "Built the WhatsApp-to-LiveKit audio bridge before LiveKit had one, first in India. Rewrote it in Rust: CPU down **80%**, memory down 50%. [The story](./?post=story-of-how-we-built-voice-agents-at-limechat)",
    "Peak chat-agent latency from 15s to 5s.",
  ] },
  { lsn: "0/0007", op: "INSERT", at: "2025", title: "Reliability", body: [
    "Load shedding, circuit breakers and fallback queues in front of Kafka, RabbitMQ, Redis and Postgres. [How](./?post=improving-resilience-at-limechat)",
  ] },
  { lsn: "0/0006", op: "ABORT", at: "2025", title: "ModelNexus", body: ["An LLM library nobody adopted. It was a good lesson."] },
  { lsn: "0/0005", op: "INSERT", at: "2024", title: "Unified Messages System", body: [
    "The service every product sends through. **100M+** messages and 1B requests a day. CRM broadcasts from 60K to 1M messages per campaign.",
  ] },
  { lsn: "0/0004", op: "UPDATE", at: "2023", title: "Postgres, Celery", body: [
    "PgBouncer took Postgres CPU from 90% to 40%. Fixed a years-old Celery and RabbitMQ bug that hung workers at peak. [Write-up](./?post=you-might-be-unaware-of-celerys-delayed-semantics)",
  ] },
  { lsn: "0/0003", op: "BEGIN", at: "2021-12", title: "LimeChat", body: ["Nikhil called and asked if I wanted to join. Three rounds later I did."] },
  { checkpoint: "before" },
  { lsn: "0/0002", op: "ABORT", at: "2021-11", title: "ClassCast", body: [
    "Rebuilt the course backend for 100K+ students in three months, then a chat platform for institutes. Five clients, then the company shut down.",
  ] },
  { lsn: "0/0001", op: "INSERT", at: "2020", title: "First job", body: ["Backend intern at The Tarzan Way."] },
  { lsn: "0/0000", op: "BEGIN", at: "2017", title: "First code", body: ["On SoloLearn, on my phone."] },
];
