import { z } from 'zod';
import { CanvasSchema } from './schema';

// 定义基本属性的验证器
const CanvasPropertiesSchema = z.object({
  width: z.number().positive(),
  height: z.number().positive(),
  backgroundColor: z.string().optional(),
  backgroundImage: z.string().optional()
});

// 定义元数据的验证器
const CanvasMetadataSchema = z.object({
  version: z.string(),
  createdAt: z.string(),
  lastModified: z.string(),
  author: z.string().optional(),
  description: z.string().optional()
});

// 定义元素类型的验证器
const BaseElementSchema = z.object({
  id: z.string(),
  type: z.enum(['rectangle', 'circle', 'triangle', 'line', 'text', 'image', 'group', 'path']),
  name: z.string().optional(),
  x: z.number(),
  y: z.number(),
  width: z.number(),
  height: z.number(),
  rotation: z.number().optional(),
  opacity: z.number().min(0).max(1).optional(),
  scaleX: z.number().optional(),
  scaleY: z.number().optional(),
  visible: z.boolean().optional(),
  locked: z.boolean().optional()
});

// 定义具体元素类型的验证器
const RectangleElementSchema = BaseElementSchema.extend({
  type: z.literal('rectangle'),
  borderRadius: z.number().optional()
});

const CircleElementSchema = BaseElementSchema.extend({
  type: z.literal('circle'),
  radius: z.number().positive()
});

const TriangleElementSchema = BaseElementSchema.extend({
  type: z.literal('triangle')
});

const LineElementSchema = BaseElementSchema.extend({
  type: z.literal('line'),
  x2: z.number(),
  y2: z.number(),
  strokeWidth: z.number().positive()
});

const TextElementSchema = BaseElementSchema.extend({
  type: z.literal('text'),
  content: z.string(),
  fontSize: z.number().positive().optional(),
  fontFamily: z.string().optional(),
  fontWeight: z.string().optional(),
  color: z.string().optional(),
  textAlign: z.enum(['left', 'center', 'right']).optional()
});

const ImageElementSchema = BaseElementSchema.extend({
  type: z.literal('image'),
  src: z.string(),
  originalWidth: z.number().positive().optional(),
  originalHeight: z.number().positive().optional()
});

const PathElementSchema = BaseElementSchema.extend({
  type: z.literal('path'),
  pathData: z.string()
});

// 定义分组元素的验证器（递归）
type GroupElement = z.infer<typeof BaseElementSchema> & {
  type: 'group';
  children: z.infer<typeof ElementSchema>[];
};

const GroupElementSchema: z.ZodType<GroupElement> = BaseElementSchema.extend({
  type: z.literal('group'),
  children: z.lazy(() => z.array(ElementSchema))
});

// 联合所有元素类型
const ElementSchema = z.union([
  RectangleElementSchema,
  CircleElementSchema,
  TriangleElementSchema,
  LineElementSchema,
  TextElementSchema,
  ImageElementSchema,
  GroupElementSchema,
  PathElementSchema
]);

// 定义完整的画布Schema验证器
export const CanvasDocumentSchema = z.object({
  $schema: z.string(),
  canvas: CanvasPropertiesSchema,
  metadata: CanvasMetadataSchema,
  elements: z.array(ElementSchema)
});

/**
 * 验证画布数据是否符合Schema
 * @param data 待验证的数据
 * @returns 验证结果
 */
export function validateCanvas(data: unknown): { 
  success: boolean; 
  data?: CanvasSchema; 
  error?: z.ZodError 
} {
  try {
    const result = CanvasDocumentSchema.parse(data);
    return { success: true, data: result as CanvasSchema };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error };
    }
    throw error;
  }
}

/**
 * 异步验证画布数据是否符合Schema
 * @param data 待验证的数据
 * @returns 验证结果
 */
export async function validateCanvasAsync(data: unknown): Promise<{ 
  success: boolean; 
  data?: CanvasSchema; 
  error?: z.ZodError 
}> {
  try {
    const result = await CanvasDocumentSchema.parseAsync(data);
    return { success: true, data: result as CanvasSchema };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error };
    }
    throw error;
  }
}