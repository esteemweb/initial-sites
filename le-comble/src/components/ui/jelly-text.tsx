import { Fragment } from "react";

/* A heading's words, each in its own box, so the jelly field
   (src/components/ui/cloth.tsx) can nudge them one by one. The spaces stay
   plain text between the boxes, so lines break exactly as before and screen
   readers read the heading as one sentence.

   `thread`: one word to carry the gold thread (home, amendment 6 Dec 2026),
   drawn when its section unrolls. Only the letters: trailing punctuation
   stays outside the thread. */

export function JellyText({ text, thread }: { text: string; thread?: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => {
        const [, letters, tail] = w.match(/^(.*?)([.,;:!?»”]*)$/)!;
        return (
          <Fragment key={i}>
            <span className="jelly-w">
              {thread && letters === thread ? (
                <>
                  <span className="thread-word">{letters}</span>
                  {tail}
                </>
              ) : (
                w
              )}
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </>
  );
}
