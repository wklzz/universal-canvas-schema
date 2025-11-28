/**
 * 元素基础接口
 */
export interface BaseElement {
  /** 元素唯一标识 */
  id: string;
  /** 元素类型 */
  type: ElementType;
  /** 元素名称 */
  name?: string;
  /** 元素位置X坐标 */
  x: number;
  /** 元素位置Y坐标 */
  y: number;
  /** 元素宽度 */
  width: number;
  /** 元素高度 */
  height: number;
  /** 旋转角度 */
  rotation?: number;
  /** 透明度 */
  opacity?: number;
  /** x缩放比例 */
  scaleX?: number;
  /** y缩放比例 */
  scaleY?: number;
  /** 是否可见 */
  visible?: boolean;
  /** 锁定状态 */
  locked?: boolean;
}

/**
 * 元素类型枚举
 */
export type ElementType = 
  | 'rectangle'
  | 'circle'
  | 'triangle'
  | 'line'
  | 'text'
  | 'image'
  | 'group'
  | 'path';

/**
 * 矩形元素
 */
export interface RectangleElement extends BaseElement {
  type: 'rectangle';
  /** 圆角半径 */
  borderRadius?: number;
}

/**
 * 圆形元素
 */
export interface CircleElement extends BaseElement {
  type: 'circle';
  /** 半径 */
  radius: number;
}

/**
 * 三角形元素
 */
export interface TriangleElement extends BaseElement {
  type: 'triangle';
}

/**
 * 直线元素
 */
export interface LineElement extends BaseElement {
  type: 'line';
  /** 结束点X坐标 */
  x2: number;
  /** 结束点Y坐标 */
  y2: number;
  /** 线条粗细 */
  strokeWidth: number;
}

/**
 * 文本元素
 */
export interface TextElement extends BaseElement {
  type: 'text';
  /** 文本内容 */
  content: string;
  /** 字体大小 */
  fontSize?: number;
  /** 字体族 */
  fontFamily?: string;
  /** 字体粗细 */
  fontWeight?: string;
  /** 文本颜色 */
  color?: string;
  /** 文本对齐方式 */
  textAlign?: 'left' | 'center' | 'right';
}

/**
 * 图片元素
 */
export interface ImageElement extends BaseElement {
  type: 'image';
  /** 图片URL */
  src: string;
  /** 图片原始宽度 */
  originalWidth?: number;
  /** 图片原始高度 */
  originalHeight?: number;
}

/**
 * 分组元素
 */
export interface GroupElement extends BaseElement {
  type: 'group';
  /** 子元素列表 */
  children: CanvasElement[];
}

/**
 * 路径元素
 */
export interface PathElement extends BaseElement {
  type: 'path';
  /** SVG路径数据 */
  pathData: string;
}

/**
 * 画布元素联合类型
 */
export type CanvasElement = 
  | RectangleElement
  | CircleElement
  | TriangleElement
  | LineElement
  | TextElement
  | ImageElement
  | GroupElement
  | PathElement;