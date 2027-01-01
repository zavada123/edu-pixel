import { app } from "@/app";
import { UserSettings } from "@/utils/UserSettings";
import { assertInitialized } from "@/utils/core";

/** The part of the editor state that the lesson checks read. */
export type Drawing = {
  readonly width: number;
  readonly height: number;
  readonly fps: number;
  readonly onionSkin: boolean;
  /** Layers from bottom to top; each layer is a list of frames; a frame is a list of pixels, row by row. */
  readonly layers: ReadonlyArray<ReadonlyArray<Uint32Array>>;
  /** Names of the files downloaded in this tab. */
  readonly downloads: readonly string[];
};

/** Reads the current drawing of the editor. */
export function readDrawing(downloads: readonly string[]): Drawing {
  const controller = assertInitialized(
    app.piskelController,
    "piskelController"
  );
  const piskel = controller.getPiskel();
  return {
    width: piskel.getWidth(),
    height: piskel.getHeight(),
    fps: controller.getFPS(),
    onionSkin: UserSettings.get(UserSettings.ONION_SKIN) === true,
    layers: controller
      .getLayers()
      .map((layer) => layer.getFrames().map((frame) => frame.getPixels())),
    downloads
  };
}
