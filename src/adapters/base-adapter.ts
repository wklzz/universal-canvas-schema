import { CanvasSchema } from '../schema';
import { CanvasElement } from '../types/elements';

/**
 * 适配器基础接口
 */
export interface CanvasAdapter {
  /**
   * 将通用Schema转换为目标库格式
   * @param schema 通用画布Schema
   * @returns 目标库格式数据
   */
  fromSchema(schema: CanvasSchema): any;

  /**
   * 将目标库格式转换为通用Schema
   * @param data 目标库格式数据
   * @returns 通用画布Schema
   */
  toSchema(data: any): CanvasSchema;

  /**
   * 创建元素
   * @param element 元素定义
   * @returns 目标库元素对象
   */
  createElement(element: CanvasElement): any;

  /**
   * 更新元素
   * @param elementId 元素ID
   * @param updates 更新内容
   * @returns 更新后的元素
   */
  updateElement(elementId: string, updates: Partial<CanvasElement>): any;

  /**
   * 删除元素
   * @param elementId 元素ID
   */
  removeElement(elementId: string): void;
}

/**
 * 抽象基础适配器类
 */
export abstract class BaseAdapter implements CanvasAdapter {
  /**
   * 将通用Schema转换为目标库格式
   * @param _schema 通用画布Schema
   * @returns 目标库格式数据
   */
  abstract fromSchema(_schema: CanvasSchema): any;

  /**
   * 将目标库格式转换为通用Schema
   * @param _data 目标库格式数据
   * @returns 通用画布Schema
   */
  abstract toSchema(_data: any): CanvasSchema;

  /**
   * 创建元素
   * @param _element 元素定义
   * @returns 目标库元素对象
   */
  abstract createElement(_element: CanvasElement): any;

  /**
   * 更新元素
   * @param _elementId 元素ID
   * @param _updates 更新内容
   * @returns 更新后的元素
   */
  abstract updateElement(_elementId: string, _updates: Partial<CanvasElement>): any;

  /**
   * 删除元素
   * @param _elementId 元素ID
   */
  abstract removeElement(_elementId: string): void;

  /**
   * 验证输入数据
   * @param data 待验证的数据
   * @returns 验证结果
   */
  protected validateInput(data: any): boolean {
    // 子类可以覆盖此方法以实现特定验证逻辑
    return !!data;
  }

  /**
   * 格式化输出数据
   * @param data 输出数据
   * @returns 格式化后的数据
   */
  protected formatOutput(data: any): any {
    // 子类可以覆盖此方法以实现特定格式化逻辑
    return data;
  }
}