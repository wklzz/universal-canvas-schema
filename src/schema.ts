import { CanvasProperties, CanvasMetadata } from './types/canvas';
import { CanvasElement } from './types/elements';

/**
 * 画布Schema接口
 */
export interface CanvasSchema {
  /** Schema版本 */
  $schema?: string;
  /** 画布属性 */
  canvas: CanvasProperties;
  /** 画布元数据 */
  metadata: CanvasMetadata;
  /** 元素列表 */
  elements: CanvasElement[];
}

/**
 * 完整的画布数据结构
 */
export interface CanvasDocument {
  /** Schema版本 */
  $schema: string;
  /** 画布属性 */
  canvas: CanvasProperties;
  /** 画布元数据 */
  metadata: CanvasMetadata;
  /** 元素列表 */
  elements: CanvasElement[];
}