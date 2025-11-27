import { validateCanvas, validateCanvasAsync } from '../validator';
import { CanvasSchema } from '../schema';

describe('Canvas Schema Validation', () => {
  const validCanvasData: CanvasSchema = {
    $schema: 'https://universal-canvas-schema.org/schema.json',
    canvas: {
      width: 800,
      height: 600,
      backgroundColor: '#ffffff'
    },
    metadata: {
      version: '1.0.0',
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString()
    },
    elements: [
      {
        id: 'rect1',
        type: 'rectangle',
        x: 100,
        y: 100,
        width: 200,
        height: 150
      }
    ]
  };

  it('should validate correct canvas data', () => {
    const result = validateCanvas(validCanvasData);
    expect(result.success).toBe(true);
    expect(result.data).toBeDefined();
  });

  it('should reject invalid canvas width', () => {
    const invalidData = {
      ...validCanvasData,
      canvas: {
        ...validCanvasData.canvas,
        width: -100 // Invalid negative width
      }
    };

    const result = validateCanvas(invalidData);
    expect(result.success).toBe(false);
    expect(result.error).toBeDefined();
  });

  it('should reject missing required fields', () => {
    const invalidData = {
      canvas: {
        width: 800,
        height: 600
      },
      metadata: {
        version: '1.0.0',
        createdAt: new Date().toISOString(),
        lastModified: new Date().toISOString()
      },
      elements: []
      // Missing $schema field
    };

    const result = validateCanvas(invalidData);
    expect(result.success).toBe(false);
    expect(result.error).toBeDefined();
  });

  it('should validate rectangle element correctly', () => {
    const canvasWithRectangle: CanvasSchema = {
      ...validCanvasData,
      elements: [
        {
          id: 'rect1',
          type: 'rectangle',
          x: 100,
          y: 100,
          width: 200,
          height: 150,
          borderRadius: 10
        }
      ]
    };

    const result = validateCanvas(canvasWithRectangle);
    expect(result.success).toBe(true);
  });

  it('should validate circle element correctly', () => {
    const canvasWithCircle: CanvasSchema = {
      ...validCanvasData,
      elements: [
        {
          id: 'circle1',
          type: 'circle',
          x: 100,
          y: 100,
          width: 100,
          height: 100,
          radius: 50
        }
      ]
    };

    const result = validateCanvas(canvasWithCircle);
    expect(result.success).toBe(true);
  });

  it('should validate text element correctly', () => {
    const canvasWithText: CanvasSchema = {
      ...validCanvasData,
      elements: [
        {
          id: 'text1',
          type: 'text',
          x: 100,
          y: 100,
          width: 200,
          height: 30,
          content: 'Hello World'
        }
      ]
    };

    const result = validateCanvas(canvasWithText);
    expect(result.success).toBe(true);
  });

  it('should validate async correctly', async () => {
    const result = await validateCanvasAsync(validCanvasData);
    expect(result.success).toBe(true);
    expect(result.data).toBeDefined();
  });
});