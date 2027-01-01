import type { Frame } from "@/model/Frame";
import type { TooltipDescriptor } from "@/utils/TooltipFormatter";
import { AbstractTransformTool } from "./AbstractTransformTool";
import { TransformUtils } from "./TransformUtils";

export class Rotate extends AbstractTransformTool {
  tooltipDescriptors: TooltipDescriptor[];

  constructor() {
    super();
    this.toolId = "tool-rotate";
    this.helpText = "Поворот проти годинникової стрілки";
    this.tooltipDescriptors = [
      { key: "alt", description: "Поворот за годинниковою стрілкою" },
      { key: "ctrl", description: "Для всіх шарів" },
      { key: "shift", description: "Для всіх кадрів" }
    ];
  }

  applyToolOnFrame_(frame: Frame, altKey: boolean): void {
    let direction;

    if (altKey) {
      direction = TransformUtils.CLOCKWISE;
    } else {
      direction = TransformUtils.COUNTERCLOCKWISE;
    }

    TransformUtils.rotate(frame, direction);
  }
}
