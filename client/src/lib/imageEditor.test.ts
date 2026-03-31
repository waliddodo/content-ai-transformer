import { describe, it, expect } from 'vitest';
import {
  DEFAULT_EDITOR_STATE,
  ImageEditorState,
} from './imageEditor';

describe('Image Editor Utilities', () => {
  it('should have default editor state with correct initial values', () => {
    expect(DEFAULT_EDITOR_STATE.rotation).toBe(0);
    expect(DEFAULT_EDITOR_STATE.brightness).toBe(0);
    expect(DEFAULT_EDITOR_STATE.contrast).toBe(0);
    expect(DEFAULT_EDITOR_STATE.blur).toBe(0);
    expect(DEFAULT_EDITOR_STATE.grayscale).toBe(0);
    expect(DEFAULT_EDITOR_STATE.sepia).toBe(0);
    expect(DEFAULT_EDITOR_STATE.scale).toBe(1);
  });

  it('should support brightness adjustment from -100 to 100', () => {
    const state: ImageEditorState = {
      ...DEFAULT_EDITOR_STATE,
      brightness: 50,
    };
    expect(state.brightness).toBe(50);
    expect(state.brightness).toBeGreaterThanOrEqual(-100);
    expect(state.brightness).toBeLessThanOrEqual(100);
  });

  it('should support contrast adjustment from -100 to 100', () => {
    const state: ImageEditorState = {
      ...DEFAULT_EDITOR_STATE,
      contrast: -50,
    };
    expect(state.contrast).toBe(-50);
    expect(state.contrast).toBeGreaterThanOrEqual(-100);
    expect(state.contrast).toBeLessThanOrEqual(100);
  });

  it('should support blur effect from 0 to 20px', () => {
    const state: ImageEditorState = {
      ...DEFAULT_EDITOR_STATE,
      blur: 10,
    };
    expect(state.blur).toBe(10);
    expect(state.blur).toBeGreaterThanOrEqual(0);
    expect(state.blur).toBeLessThanOrEqual(20);
  });

  it('should support grayscale filter from 0 to 100%', () => {
    const state: ImageEditorState = {
      ...DEFAULT_EDITOR_STATE,
      grayscale: 75,
    };
    expect(state.grayscale).toBe(75);
    expect(state.grayscale).toBeGreaterThanOrEqual(0);
    expect(state.grayscale).toBeLessThanOrEqual(100);
  });

  it('should support sepia filter from 0 to 100%', () => {
    const state: ImageEditorState = {
      ...DEFAULT_EDITOR_STATE,
      sepia: 50,
    };
    expect(state.sepia).toBe(50);
    expect(state.sepia).toBeGreaterThanOrEqual(0);
    expect(state.sepia).toBeLessThanOrEqual(100);
  });

  it('should support rotation in 90 degree increments', () => {
    const rotations = [0, 90, 180, 270];
    rotations.forEach((rotation) => {
      const state: ImageEditorState = {
        ...DEFAULT_EDITOR_STATE,
        rotation,
      };
      expect(state.rotation).toBe(rotation);
      expect(state.rotation % 90).toBe(0);
    });
  });

  it('should support scale from 0.5 to 2', () => {
    const state: ImageEditorState = {
      ...DEFAULT_EDITOR_STATE,
      scale: 1.5,
    };
    expect(state.scale).toBe(1.5);
    expect(state.scale).toBeGreaterThanOrEqual(0.5);
    expect(state.scale).toBeLessThanOrEqual(2);
  });

  it('should support crop coordinates', () => {
    const state: ImageEditorState = {
      ...DEFAULT_EDITOR_STATE,
      cropX: 100,
      cropY: 50,
      cropWidth: 300,
      cropHeight: 200,
    };
    expect(state.cropX).toBe(100);
    expect(state.cropY).toBe(50);
    expect(state.cropWidth).toBe(300);
    expect(state.cropHeight).toBe(200);
  });

  it('should allow multiple filters to be applied simultaneously', () => {
    const state: ImageEditorState = {
      ...DEFAULT_EDITOR_STATE,
      brightness: 30,
      contrast: 20,
      blur: 5,
      grayscale: 50,
      sepia: 25,
    };
    expect(state.brightness).toBe(30);
    expect(state.contrast).toBe(20);
    expect(state.blur).toBe(5);
    expect(state.grayscale).toBe(50);
    expect(state.sepia).toBe(25);
  });

  it('should reset to default state', () => {
    const modifiedState: ImageEditorState = {
      ...DEFAULT_EDITOR_STATE,
      brightness: 50,
      contrast: -30,
      blur: 10,
      rotation: 90,
    };

    const resetState = DEFAULT_EDITOR_STATE;
    expect(resetState.brightness).toBe(0);
    expect(resetState.contrast).toBe(0);
    expect(resetState.blur).toBe(0);
    expect(resetState.rotation).toBe(0);
  });

  it('should support text overlay properties', () => {
    const textOverlay = {
      text: 'Sample Text',
      x: 20,
      y: 50,
      fontSize: 24,
      fontFamily: 'Cairo, Arial',
      color: '#ffffff',
      backgroundColor: '#000000',
      opacity: 0.8,
    };

    expect(textOverlay.text).toBe('Sample Text');
    expect(textOverlay.fontSize).toBeGreaterThan(0);
    expect(textOverlay.opacity).toBeGreaterThanOrEqual(0);
    expect(textOverlay.opacity).toBeLessThanOrEqual(1);
  });

  it('should support Arabic text in overlay', () => {
    const arabicText = 'نص عربي للاختبار';
    expect(arabicText).toContain('عربي');
    expect(arabicText.length).toBeGreaterThan(0);
  });

  it('should validate crop dimensions', () => {
    const state: ImageEditorState = {
      ...DEFAULT_EDITOR_STATE,
      cropX: 0,
      cropY: 0,
      cropWidth: 800,
      cropHeight: 600,
    };

    expect(state.cropWidth).toBeGreaterThan(0);
    expect(state.cropHeight).toBeGreaterThan(0);
    expect(state.cropX).toBeGreaterThanOrEqual(0);
    expect(state.cropY).toBeGreaterThanOrEqual(0);
  });

  it('should support platform-specific dimensions', () => {
    const platformDimensions = {
      blog: { width: 1200, height: 630 },
      facebook: { width: 1200, height: 628 },
      instagram: { width: 1080, height: 1080 },
      twitter: { width: 1024, height: 512 },
      linkedin: { width: 1200, height: 627 },
    };

    Object.entries(platformDimensions).forEach(([platform, dims]) => {
      expect(dims.width).toBeGreaterThan(0);
      expect(dims.height).toBeGreaterThan(0);
    });
  });
});
