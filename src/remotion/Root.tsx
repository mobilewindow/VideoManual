import { registerRoot } from "remotion";
import React from "react";
import { Composition } from "remotion";
import { InstructionalVideo } from "./InstructionalVideo";
import storyboard from "../../phase0/storyboard.json";

const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {storyboard.clips.map((clip, i) => (
        <Composition
          key={clip.id}
          id={clip.id}
          component={() => (
            <InstructionalVideo
              title={clip.title}
              narration={clip.narration}
              visualBeats={clip.visual_beats}
              durationSeconds={clip.duration_seconds}
              themeIndex={i}
            />
          )}
          durationInFrames={clip.duration_seconds * FPS}
          fps={FPS}
          width={720}
          height={1280}
        />
      ))}
    </>
  );
};

registerRoot(RemotionRoot);
