/**
 * Universal Canvas Schema 使用示例
 * 
 * 这个示例演示了如何使用Universal Canvas Schema进行数据定义、验证和适配
 */

import { CanvasDocumentSchema, validateCanvas } from '../src/validator';
import { CanvasSchema } from '../src/schema';
import { FabricAdapter } from '../src/adapters/fabric-adapter';
import { SkylineAdapter } from '../src/adapters/skyline-adapter';

// 1. 创建一个符合Schema的Canvas文档
const canvasDocument: CanvasSchema = {
  $schema: "https://universal-canvas-schema.org/schema.json",
  canvas: {
    width: 800,
    height: 600,
    backgroundColor: "#f0f0f0"
  },
  metadata: {
    version: "1.0.0",
    createdAt: new Date().toISOString(),
    lastModified: new Date().toISOString(),
    author: "Universal Canvas Developer",
    description: "示例画布文档"
  },
  elements: [
    // 矩形元素
    {
      id: "rect1",
      type: "rectangle",
      name: "示例矩形",
      x: 100,
      y: 100,
      width: 200,
      height: 150,
      borderRadius: 10,
      rotation: 0,
      opacity: 1,
      scaleX: 1.5,
      scaleY: 1.2,
      visible: true,
      locked: false
    },
    // 圆形元素
    {
      id: "circle1",
      type: "circle",
      name: "示例圆形",
      x: 400,
      y: 200,
      width: 100,
      height: 100,
      radius: 50,
      rotation: 0,
      opacity: 0.8,
      scaleX: 0.8,
      scaleY: 0.8,
      visible: true,
      locked: false
    },
    // 文本元素
    {
      id: "text1",
      type: "text",
      name: "示例文本",
      x: 200,
      y: 300,
      width: 200,
      height: 30,
      content: "Hello, Universal Canvas!",
      fontSize: 24,
      fontFamily: "Arial",
      fontWeight: "normal",
      color: "#333333",
      textAlign: "center",
      rotation: 0,
      opacity: 1,
      scaleX: 1.2,
      scaleY: 1.2,
      visible: true,
      locked: false
    },
    // 图片元素
    {
      id: "image1",
      type: "image",
      name: "示例图片",
      x: 500,
      y: 100,
      width: 150,
      height: 150,
      src: "https://example.com/image.png",
      originalWidth: 300,
      originalHeight: 300,
      rotation: 0,
      opacity: 1,
      scaleX: 1.3,
      scaleY: 1.3,
      visible: true,
      locked: false
    }
  ]
};

// 2. 验证Canvas数据
console.log("开始验证Canvas数据...");
const validationResult = validateCanvas(canvasDocument);
if (validationResult.success) {
  console.log("✅ 数据验证通过");
  console.log("验证后的数据:", validationResult.data);
} else {
  console.log("❌ 数据验证失败");
  console.log("错误信息:", validationResult.error?.issues);
}

// 3. 使用Fabric适配器
console.log("\n--- 使用Fabric适配器 ---");
const fabricAdapter = new FabricAdapter();

// 将通用Schema转换为Fabric格式
const fabricData = fabricAdapter.fromSchema(canvasDocument);
console.log("转换为Fabric格式:", fabricData);

// 将Fabric格式转换回通用Schema
const fabricToSchema = fabricAdapter.toSchema(fabricData);
console.log("从Fabric格式转换回Schema:", fabricToSchema);

// 4. 使用Skyline适配器
console.log("\n--- 使用Skyline适配器 ---");
const skylineAdapter = new SkylineAdapter();

// 将通用Schema转换为Skyline格式
const skylineData = skylineAdapter.fromSchema(canvasDocument);
console.log("转换为Skyline格式:", skylineData);

// 将Skyline格式转换回通用Schema
const skylineToSchema = skylineAdapter.toSchema(skylineData);
console.log("从Skyline格式转换回Schema:", skylineToSchema);

// 5. 元素操作示例
console.log("\n--- 元素操作示例 ---");
// 创建新元素
const newElement = {
  id: "new-rect",
  type: "rectangle" as const,
  name: "新创建的矩形",
  x: 300,
  y: 400,
  width: 100,
  height: 80,
  scaleX: 2,
  scaleY: 1.5
};

const fabricElement = fabricAdapter.createElement(newElement);
console.log("创建的Fabric元素:", fabricElement);

// 更新元素
fabricAdapter.updateElement("rect1", { 
  x: 150, 
  y: 150, 
  width: 250 
});

// 删除元素
fabricAdapter.removeElement("circle1");

console.log("元素操作完成");

export { canvasDocument, validationResult };