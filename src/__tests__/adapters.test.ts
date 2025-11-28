import { FabricAdapter } from '../adapters/fabric-adapter';
import { SkylineAdapter } from '../adapters/skyline-adapter';
import { CanvasSchema } from '../schema';

describe('Canvas Adapters', () => {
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
      },
      {
        id: 'circle1',
        type: 'circle',
        x: 300,
        y: 200,
        width: 100,
        height: 100,
        radius: 50
      },
      {
        id: 'text1',
        type: 'text',
        x: 200,
        y: 300,
        width: 200,
        height: 30,
        content: 'Hello World'
      }
    ]
  };

  describe('FabricAdapter', () => {
    let fabricAdapter: FabricAdapter;

    beforeEach(() => {
      fabricAdapter = new FabricAdapter();
    });

    it('should convert schema to fabric format', () => {
      const fabricData = fabricAdapter.fromSchema(validCanvasData);
      expect(fabricData).toBeDefined();
      expect(fabricData.width).toBe(800);
      expect(fabricData.height).toBe(600);
      expect(fabricData.objects).toHaveLength(3);
    });

    it('should convert fabric format to schema', () => {
      const fabricData = fabricAdapter.fromSchema(validCanvasData);
      const schemaData = fabricAdapter.toSchema(fabricData);
      
      expect(schemaData).toBeDefined();
      expect(schemaData.canvas.width).toBe(800);
      expect(schemaData.canvas.height).toBe(600);
      expect(schemaData.elements).toHaveLength(3);
    });

    it('should create element', () => {
      const element = {
        id: 'test-rect',
        type: 'rectangle' as const,
        x: 100,
        y: 100,
        width: 200,
        height: 150
      };
      
      const fabricElement = fabricAdapter.createElement(element);
      expect(fabricElement).toBeDefined();
      expect(fabricElement.type).toBe('rect');
    });

    it('should create element with scale properties', () => {
      const element = {
        id: 'scaled-test-rect',
        type: 'rectangle' as const,
        x: 100,
        y: 100,
        width: 200,
        height: 150,
        scaleX: 1.5,
        scaleY: 1.2
      };
      
      const fabricElement = fabricAdapter.createElement(element);
      expect(fabricElement).toBeDefined();
      expect(fabricElement.type).toBe('rect');
      expect(fabricElement.scaleX).toBe(1.5);
      expect(fabricElement.scaleY).toBe(1.2);
    });

    it('should update element', () => {
      const result = fabricAdapter.updateElement('rect1', { 
        x: 150, 
        y: 150 
      });
      // The mock implementation just logs to console, so we can't assert much
      expect(result).toBeNull();
    });

    it('should remove element', () => {
      // The mock implementation just logs to console, so we can't assert much
      expect(() => fabricAdapter.removeElement('rect1')).not.toThrow();
    });
  });

  describe('SkylineAdapter', () => {
    let skylineAdapter: SkylineAdapter;

    beforeEach(() => {
      skylineAdapter = new SkylineAdapter();
    });

    it('should convert schema to skyline format', () => {
      const skylineData = skylineAdapter.fromSchema(validCanvasData);
      expect(skylineData).toBeDefined();
      expect(skylineData.canvas.width).toBe(800);
      expect(skylineData.canvas.height).toBe(600);
      expect(skylineData.elements).toHaveLength(3);
    });

    it('should convert skyline format to schema', () => {
      const skylineData = skylineAdapter.fromSchema(validCanvasData);
      const schemaData = skylineAdapter.toSchema(skylineData);
      
      expect(schemaData).toBeDefined();
      expect(schemaData.canvas.width).toBe(800);
      expect(schemaData.canvas.height).toBe(600);
      expect(schemaData.elements).toHaveLength(3);
    });

    it('should create element', () => {
      const element = {
        id: 'test-circle',
        type: 'circle' as const,
        x: 100,
        y: 100,
        width: 100,
        height: 100,
        radius: 50
      };
      
      const skylineElement = skylineAdapter.createElement(element);
      expect(skylineElement).toBeDefined();
      expect(skylineElement.type).toBe('circle');
    });

    it('should create element with scale properties', () => {
      const element = {
        id: 'scaled-test-circle',
        type: 'circle' as const,
        x: 100,
        y: 100,
        width: 100,
        height: 100,
        radius: 50,
        scaleX: 0.8,
        scaleY: 0.8
      };
      
      const skylineElement = skylineAdapter.createElement(element);
      expect(skylineElement).toBeDefined();
      expect(skylineElement.type).toBe('circle');
      expect(skylineElement.scaleX).toBe(0.8);
      expect(skylineElement.scaleY).toBe(0.8);
    });

    it('should update element', () => {
      const result = skylineAdapter.updateElement('circle1', { 
        radius: 60 
      });
      // The mock implementation just logs to console, so we can't assert much
      expect(result).toBeNull();
    });

    it('should remove element', () => {
      // The mock implementation just logs to console, so we can't assert much
      expect(() => skylineAdapter.removeElement('circle1')).not.toThrow();
    });
  });
});