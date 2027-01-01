import type { Frame } from "@/model/Frame";
import type { TooltipDescriptor } from "@/utils/TooltipFormatter";
import { AbstractTransformTool } from "./AbstractTransformTool";
import { TransformUtils } from "./TransformUtils";

export class Center extends AbstractTransformTool {
  tooltipDescriptors: TooltipDescriptor[];

  constructor() {
    super();
    this.toolId = "tool-center";
    this.helpText = "Вирівняти малюнок по центру";
    this.tooltipDescriptors = [
      { key: "ctrl", description: "Для всіх шарів" },
      { key: "shift", description: "Для всіх кадрів" }
    ];
  }

  applyToolOnFrame_(frame: Frame): void {
    TransformUtils.center(frame);
  }
}
