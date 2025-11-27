/**
 * Canvas基础属性
 */
export interface CanvasProperties {
  /** 画布宽度 */
  width: number;
  /** 画布高度 */
  height: number;
  /** 背景颜色 */
  backgroundColor?: string;
  /** 背景图片URL */
  backgroundImage?: string;
}

/**
 * 画布元数据
 */
export interface CanvasMetadata {
  /** 版本号 */
  version: string;
  /** 创建时间 */
  createdAt: string;
  /** 最后修改时间 */
  lastModified: string;
  /** 作者信息 */
  author?: string;
  /** 描述信息 */
  description?: string;
}