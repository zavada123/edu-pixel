import type { Frame } from "@/model/Frame";
import type { TooltipDescriptor } from "@/utils/TooltipFormatter";
import { AbstractTransformTool } from "./AbstractTransformTool";
import { TransformUtils } from "./TransformUtils";

export class Flip extends AbstractTransformTool {
  tooltipDescriptors: TooltipDescriptor[];

  constructor() {
    super();
    this.toolId = "tool-flip";
    this.helpText = "Віддзеркалити по горизонталі";
    this.tooltipDescriptors = [
      { key: "alt", description: "Віддзеркалити по вертикалі" },
      { key: "ctrl", description: "Для всіх шарів" },
      { key: "shift", description: "Для всіх кадрів" }
    ];
  }

  applyToolOnFrame_(frame: Frame, altKey: boolean): void {
    let axis;

    if (altKey) {
      axis = TransformUtils.HORIZONTAL;
    } else {
      axis = TransformUtils.VERTICAL;
    }

    TransformUtils.flip(frame, axis);
  }
}
