import { registerRoot } from "remotion";
import React from "react";
import { Composition } from "remotion";
import { InstructionalVideo } from "./InstructionalVideo";
import { DigitalHumanVideo } from "./DigitalHumanVideo";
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

      {/* Digital human presenter compositions (02-07; 01 has real digital video) */}
      {storyboard.clips.slice(1).map((clip, i) => (
        <Composition
          key={`digital-${clip.id}`}
          id={`digital-${clip.id}`}
          component={() => (
            <DigitalHumanVideo
              title={clip.title}
              narration={clip.narration}
              durationSeconds={clip.duration_seconds}
              themeIndex={i + 1}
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
