import { CanvasSchema } from '../schema';
import { CanvasElement } from '../types/elements';
import { BaseAdapter } from './base-adapter';

/**
 * Fabric.js适配器
 * 用于将通用Schema转换为Fabric.js格式，或将Fabric.js格式转换为通用Schema
 */
export class FabricAdapter extends BaseAdapter {
  /**
   * 将通用Schema转换为Fabric.js格式
   * @param schema 通用画布Schema
   * @returns Fabric.js格式数据
   */
  fromSchema(schema: CanvasSchema): any {
    // 这里应该是将通用Schema转换为Fabric.js对象的实现
    // 由于我们没有实际的Fabric.js依赖，这里只是示例实现
    const fabricObjects: any[] = [];
    
    for (const element of schema.elements) {
      const fabricObject = this.elementToFabric(element);
      if (fabricObject) {
        fabricObjects.push(fabricObject);
      }
    }
    
    return {
      objects: fabricObjects,
      background: schema.canvas.backgroundColor || 'white',
      width: schema.canvas.width,
      height: schema.canvas.height
    };
  }

  /**
   * 将Fabric.js格式转换为通用Schema
   * @param data Fabric.js格式数据
   * @returns 通用画布Schema
   */
  toSchema(data: any): CanvasSchema {
    // 这里应该是将Fabric.js对象转换为通用Schema的实现
    // 示例实现：
    const elements: CanvasElement[] = [];
    
    if (data.objects && Array.isArray(data.objects)) {
      for (const fabricObject of data.objects) {
        const element = this.fabricToElement(fabricObject);
        if (element) {
          elements.push(element);
        }
      }
    }
    
    return {
      $schema: 'https://universal-canvas-schema.org/schema.json',
      canvas: {
        width: data.width || 800,
        height: data.height || 600,
        backgroundColor: data.background || 'white'
      },
      metadata: {
        version: '1.0.0',
        createdAt: new Date().toISOString(),
        lastModified: new Date().toISOString()
      },
      elements
    };
  }

  /**
   * 创建元素
   * @param element 元素定义
   * @returns Fabric.js元素对象
   */
  createElement(element: CanvasElement): any {
    return this.elementToFabric(element);
  }

  /**
   * 更新元素
   * @param elementId 元素ID
   * @param updates 更新内容
   * @returns 更新后的元素
   */
  updateElement(elementId: string, updates: Partial<CanvasElement>): any {
    // 实际实现中，这里应该更新Fabric.js画布上的元素
    return null;
  }

  /**
   * 删除元素
   * @param elementId 元素ID
   */
  removeElement(elementId: string): void {
    // 实际实现中，这里应该从Fabric.js画布上删除元素
  }

  /**
   * 将通用元素转换为Fabric.js对象
   * @param element 通用元素
   * @returns Fabric.js对象
   */
  private elementToFabric(element: CanvasElement): any {
    switch (element.type) {
    case 'rectangle':
      return {
        type: 'rect',
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        scaleX: element.scaleX || 1,
        scaleY: element.scaleY || 1,
        fill: 'rgba(255, 0, 0, 0.5)',
        stroke: 'red',
        strokeWidth: 1
      };
      
    case 'circle':
      return {
        type: 'circle',
        left: element.x,
        top: element.y,
        radius: element.radius,
        scaleX: element.scaleX || 1,
        scaleY: element.scaleY || 1,
        fill: 'rgba(0, 255, 0, 0.5)',
        stroke: 'green',
        strokeWidth: 1
      };
      
    case 'text':
      return {
        type: 'text',
        left: element.x,
        top: element.y,
        text: element.content,
        fontSize: element.fontSize || 16,
        scaleX: element.scaleX || 1,
        scaleY: element.scaleY || 1,
        fill: element.color || 'black'
      };
      
    default:
      // 对于不支持的类型，返回null
      return null;
    }
  }

  /**
   * 将Fabric.js对象转换为通用元素
   * @param fabricObject Fabric.js对象
   * @returns 通用元素
   */
  private fabricToElement(fabricObject: any): CanvasElement | null {
    const baseElement = {
      id: fabricObject.id || Math.random().toString(36).substr(2, 9),
      name: fabricObject.name || undefined,
      x: fabricObject.left || 0,
      y: fabricObject.top || 0,
      width: fabricObject.width || 0,
      height: fabricObject.height || 0,
      rotation: fabricObject.angle || 0,
      opacity: fabricObject.opacity || 1,
      scaleX: fabricObject.scaleX || 1,
      scaleY: fabricObject.scaleY || 1,
      visible: fabricObject.visible !== false,
      locked: fabricObject.locked || false
    };

    switch (fabricObject.type) {
    case 'rect':
      return {
        ...baseElement,
        type: 'rectangle',
        borderRadius: 0 // Fabric.js矩形默认没有圆角
      };
      
    case 'circle':
      return {
        ...baseElement,
        type: 'circle',
        radius: fabricObject.radius || Math.min(baseElement.width, baseElement.height) / 2
      };
      
    case 'text':
      return {
        ...baseElement,
        type: 'text',
        content: fabricObject.text || '',
        fontSize: fabricObject.fontSize || 16,
        color: fabricObject.fill || 'black'
      };
      
    default:
      // 对于不支持的类型，返回null
      return null;
    }
  }
}