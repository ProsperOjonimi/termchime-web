const transcriptTurns = [
  {
    speaker: "YOU",
    kind: "spoken",
    message: "Before we implement this, walk me through the auth flow.",
  },
  {
    speaker: "AGENT",
    kind: "reply",
    message:
      "The client sends the credentials to the server. The server validates them and creates a session. Let's review the failure cases before we change anything.",
  },
  {
    speaker: "YOU",
    kind: "spoken",
    message: "What happens when a session expires?",
  },
  {
    speaker: "AGENT",
    kind: "reply",
    message:
      "The app should ask you to sign in again. Let's check how this project handles expired sessions.",
  },
] as const;

const voiceBars = [6, 12, 18, 10, 15, 8, 5] as const;

export function TerminalConversation() {
  return (
    <figure
      aria-label="A conversation with a coding agent in the terminal"
      className="conversation-figure"
      id="conversation"
    >
      <section aria-labelledby="terminal-title" className="terminal-frame">
        <header className="terminal-header">
          <div className="terminal-header__project">
            <span aria-hidden="true" className="terminal-prompt">
              &gt;
            </span>
            <p id="terminal-title">my-project</p>
          </div>
          <p className="terminal-header__target">OpenCode</p>
        </header>

        <ol aria-label="Conversation transcript" className="transcript">
          {transcriptTurns.map((turn, index) => (
            <li className="transcript-turn" key={`${turn.speaker}-${index}`}>
              <span aria-hidden="true" className="transcript-turn__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="transcript-turn__body">
                <div className="transcript-turn__meta">
                  <span className="transcript-turn__speaker">{turn.speaker}</span>
                  <span className="transcript-turn__kind">{turn.kind}</span>
                  {turn.speaker === "YOU" && (
                    <span aria-hidden="true" className="turn-waveform">
                      {voiceBars.map((height, barIndex) => (
                        <i key={barIndex} style={{ height: `${height}px` }} />
                      ))}
                    </span>
                  )}
                </div>
                <p>{turn.message}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </figure>
  );
}
