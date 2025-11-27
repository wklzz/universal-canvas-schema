/**
 * 边框样式
 */
export interface BorderStyle {
  /** 边框颜色 */
  color?: string;
  /** 边框宽度 */
  width?: number;
  /** 边框样式 */
  style?: 'solid' | 'dashed' | 'dotted';
}

/**
 * 阴影样式
 */
export interface ShadowStyle {
  /** 阴影颜色 */
  color?: string;
  /** 水平偏移 */
  offsetX?: number;
  /** 垂直偏移 */
  offsetY?: number;
  /** 模糊半径 */
  blur?: number;
}

/**
 * 渐变样式
 */
export interface GradientStyle {
  /** 渐变类型 */
  type: 'linear' | 'radial';
  /** 渐变方向（线性渐变） */
  direction?: number;
  /** 渐变中心点X坐标（径向渐变） */
  centerX?: number;
  /** 渐变中心点Y坐标（径向渐变） */
  centerY?: number;
  /** 渐变半径（径向渐变） */
  radius?: number;
  /** 颜色停止点 */
  stops: GradientStop[];
}

/**
 * 渐变颜色停止点
 */
export interface GradientStop {
  /** 颜色值 */
  color: string;
  /** 位置（0-1之间） */
  offset: number;
}