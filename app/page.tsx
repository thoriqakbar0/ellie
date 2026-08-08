"use client";

import Vapi from "@vapi-ai/web";
import { useEffect, useRef, useState } from "react";

import { getEllieConfig } from "./config";
import { VoiceOrb } from "./voice-orb";

type Language = "english" | "korean";

/** Renders and owns the complete Ellie voice-call experience. */
export default function HomePage() {
  const vapiRef = useRef<Vapi | null>(null);
  const [name, setName] = useState("");
  const [language, setLanguage] = useState<Language>("english");
  const [hasMicrophone, setHasMicrophone] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(0.08);
  const [status, setStatus] = useState("Connect your microphone to begin.");

  useEffect(() => {
    return () => {
      vapiRef.current?.stop();
    };
  }, []);

  async function connectMicrophone(): Promise<void> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      setHasMicrophone(true);
      setStatus("Microphone connected.");
    } catch {
      setStatus("Microphone access failed. Check your browser settings.");
    }
  }

  async function startCall(): Promise<void> {
    const config = getEllieConfig();

    if (!config) {
      setStatus("Ellie is not configured. Add the three public Vapi values.");
      return;
    }

    setIsConnecting(true);
    setStatus("Connecting...");

    const vapi = new Vapi(config.publicKey);
    vapiRef.current = vapi;

    vapi.on("call-start", () => {
      setIsConnecting(false);
      setIsCallActive(true);
      setStatus(language === "korean" ? "한국어로 듣고 있어요." : "Ellie is listening.");

      if (name.trim()) {
        vapi.send({
          type: "add-message",
          message: {
            role: "system",
            content: `You are talking with ${name.trim()}. Refer to them by name.`,
          },
        });
      }
    });
    vapi.on("call-end", () => {
      setIsCallActive(false);
      setIsConnecting(false);
      setVolumeLevel(0.08);
      setStatus("Call ended.");
    });
    vapi.on("volume-level", (level) => setVolumeLevel(level));
    vapi.on("error", () => {
      setIsConnecting(false);
      setStatus("The call failed. Try again.");
    });

    const assistantId =
      language === "korean" ? config.koreanAssistantId : config.englishAssistantId;

    try {
      await vapi.start(assistantId);
    } catch {
      setIsConnecting(false);
      setStatus("The call failed. Try again.");
    }
  }

  function endCall(): void {
    vapiRef.current?.say(
      language === "korean"
        ? "감사합니다. 저와 이야기해 주셔서 감사합니다. 안녕히 가세요!"
        : "Thank you for talking with me. Goodbye!",
      true,
    );
    vapiRef.current?.stop();
  }

  return (
    <main>
      <article className="card">
        <h1>Ellie: Your AI Mental Health Companion</h1>

        <div className="orb-panel">
          <VoiceOrb level={volumeLevel} />
        </div>

        <div className="controls">
          <label>
            <span>Your name</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
              disabled={isCallActive}
            />
          </label>

          <fieldset disabled={isConnecting || isCallActive}>
            <legend>Language</legend>
            <button
              type="button"
              className={language === "english" ? "selected" : ""}
              onClick={() => setLanguage("english")}
            >
              English
            </button>
            <button
              type="button"
              className={language === "korean" ? "selected" : ""}
              onClick={() => setLanguage("korean")}
            >
              한국어
            </button>
          </fieldset>

          {!hasMicrophone ? (
            <button type="button" className="primary" onClick={connectMicrophone}>
              Connect Microphone
            </button>
          ) : isCallActive ? (
            <button type="button" className="danger" onClick={endCall}>
              End Call
            </button>
          ) : (
            <button type="button" className="primary" onClick={startCall} disabled={isConnecting}>
              {isConnecting ? "Connecting..." : "Talk to Ellie"}
            </button>
          )}

          <p className="status" aria-live="polite">{status}</p>
        </div>

        <section className="notice">
          <p>This AI captures the conversation to improve future experiences.</p>
          <p>이 AI는 더 나은 경험을 제공하기 위해 대화를 기록하여 서비스를 개선합니다.</p>
        </section>

        <section className="faq">
          <h2>Frequently Asked Questions</h2>
          <dl>
            <dt>Does Ellie remember our conversations?</dt>
            <dd>No. Ellie does not store or remember past conversations.</dd>
            <dt>Who built Ellie?</dt>
            <dd>Thoriq, Haikal, and Ka-yong (김가영) built Ellie.</dd>
            <dt>Why was Ellie built?</dt>
            <dd>We researched whether people find difficult topics easier to discuss with AI companions.</dd>
          </dl>

          <h2>자주 묻는 질문</h2>
          <dl>
            <dt>엘리는 이전 대화를 기억하나요?</dt>
            <dd>아니요. 엘리는 이전 대화를 저장하거나 기억하지 않습니다.</dd>
            <dt>엘리는 누가 만들었나요?</dt>
            <dd>토리크, 하이칼, 그리고 김가영이 엘리를 만들었습니다.</dd>
            <dt>엘리는 왜 만들어졌나요?</dt>
            <dd>사람들이 AI 동반자와 어려운 주제를 더 쉽게 이야기할 수 있는지 연구했습니다.</dd>
          </dl>
        </section>
      </article>
    </main>
  );
}

