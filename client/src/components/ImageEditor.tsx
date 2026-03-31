import React, { useState, useEffect } from 'react';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  RotateCw,
  Maximize2,
  Crop,
  Palette,
  Type,
  Download,
  RotateCcw,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  applyFilters,
  cropImage,
  resizeImage,
  addTextOverlay,
  rotateImage,
  downloadImage,
  ImageEditorState,
  DEFAULT_EDITOR_STATE,
} from '@/lib/imageEditor';

interface ImageEditorProps {
  imageUrl: string;
  onSave?: (editedImageUrl: string) => void;
  onClose?: () => void;
}

export default function ImageEditor({ imageUrl, onSave, onClose }: ImageEditorProps) {
  const [state, setState] = useState<ImageEditorState>(DEFAULT_EDITOR_STATE);
  const [previewUrl, setPreviewUrl] = useState(imageUrl);
  const [isLoading, setIsLoading] = useState(false);
  const [textOverlay, setTextOverlay] = useState('');
  const [textColor, setTextColor] = useState('#ffffff');
  const [textSize, setTextSize] = useState(24);

  // Apply filters when state changes
  useEffect(() => {
    const applyChanges = async () => {
      setIsLoading(true);
      try {
        const filtered = await applyFilters(imageUrl, state);
        setPreviewUrl(filtered);
      } catch (error) {
        toast.error('فشل تطبيق التأثيرات');
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(applyChanges, 300);
    return () => clearTimeout(timer);
  }, [state, imageUrl]);

  const handleRotate = async (degrees: number) => {
    setIsLoading(true);
    try {
      const rotated = await rotateImage(previewUrl, degrees);
      setPreviewUrl(rotated);
      setState((prev) => ({
        ...prev,
        rotation: (prev.rotation + degrees) % 360,
      }));
      toast.success('تم تدوير الصورة');
    } catch (error) {
      toast.error('فشل تدوير الصورة');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddText = async () => {
    if (!textOverlay.trim()) {
      toast.error('أدخل نصاً');
      return;
    }

    setIsLoading(true);
    try {
      const withText = await addTextOverlay(previewUrl, textOverlay, {
        x: 20,
        y: 50,
        fontSize: textSize,
        fontFamily: 'Cairo, Arial',
        color: textColor,
        backgroundColor: '#000000',
        opacity: 0.8,
      });
      setPreviewUrl(withText);
      setTextOverlay('');
      toast.success('تم إضافة النص');
    } catch (error) {
      toast.error('فشل إضافة النص');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setState(DEFAULT_EDITOR_STATE);
    setPreviewUrl(imageUrl);
    setTextOverlay('');
    toast.success('تم إعادة تعيين الصورة');
  };

  const handleDownload = () => {
    downloadImage(previewUrl, 'edited-image.png');
    toast.success('تم تحميل الصورة');
  };

  const handleSave = () => {
    if (onSave) {
      onSave(previewUrl);
      toast.success('تم حفظ الصورة');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 space-y-6">
      {/* Preview */}
      <Card className="p-4 bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
        <div className="flex justify-center items-center min-h-96 bg-black rounded-lg overflow-hidden">
          <img
            src={previewUrl}
            alt="محرر الصور"
            className="max-w-full max-h-96 object-contain"
          />
        </div>
      </Card>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Brightness & Contrast */}
        <Card className="p-4 space-y-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Palette className="w-5 h-5" />
            السطوع والتباين
          </h3>

          <div>
            <label className="text-sm font-medium">السطوع</label>
            <Slider
              value={[state.brightness]}
              onValueChange={(val) =>
                setState((prev) => ({ ...prev, brightness: val[0] }))
              }
              min={-100}
              max={100}
              step={5}
              className="mt-2"
            />
            <span className="text-xs text-gray-400">{state.brightness}%</span>
          </div>

          <div>
            <label className="text-sm font-medium">التباين</label>
            <Slider
              value={[state.contrast]}
              onValueChange={(val) =>
                setState((prev) => ({ ...prev, contrast: val[0] }))
              }
              min={-100}
              max={100}
              step={5}
              className="mt-2"
            />
            <span className="text-xs text-gray-400">{state.contrast}%</span>
          </div>
        </Card>

        {/* Filters */}
        <Card className="p-4 space-y-4">
          <h3 className="font-bold text-lg">المرشحات</h3>

          <div>
            <label className="text-sm font-medium">التمويه</label>
            <Slider
              value={[state.blur]}
              onValueChange={(val) =>
                setState((prev) => ({ ...prev, blur: val[0] }))
              }
              min={0}
              max={20}
              step={1}
              className="mt-2"
            />
            <span className="text-xs text-gray-400">{state.blur}px</span>
          </div>

          <div>
            <label className="text-sm font-medium">الرمادي</label>
            <Slider
              value={[state.grayscale]}
              onValueChange={(val) =>
                setState((prev) => ({ ...prev, grayscale: val[0] }))
              }
              min={0}
              max={100}
              step={5}
              className="mt-2"
            />
            <span className="text-xs text-gray-400">{state.grayscale}%</span>
          </div>

          <div>
            <label className="text-sm font-medium">السيبيا</label>
            <Slider
              value={[state.sepia]}
              onValueChange={(val) =>
                setState((prev) => ({ ...prev, sepia: val[0] }))
              }
              min={0}
              max={100}
              step={5}
              className="mt-2"
            />
            <span className="text-xs text-gray-400">{state.sepia}%</span>
          </div>
        </Card>

        {/* Rotation & Scale */}
        <Card className="p-4 space-y-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <RotateCw className="w-5 h-5" />
            التدوير والتكبير
          </h3>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleRotate(90)}
              disabled={isLoading}
            >
              دوران 90°
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleRotate(180)}
              disabled={isLoading}
            >
              دوران 180°
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleRotate(270)}
              disabled={isLoading}
            >
              دوران 270°
            </Button>
          </div>

          <div>
            <label className="text-sm font-medium">التكبير/التصغير</label>
            <Slider
              value={[state.scale]}
              onValueChange={(val) =>
                setState((prev) => ({ ...prev, scale: val[0] }))
              }
              min={0.5}
              max={2}
              step={0.1}
              className="mt-2"
            />
            <span className="text-xs text-gray-400">{(state.scale * 100).toFixed(0)}%</span>
          </div>
        </Card>

        {/* Text Overlay */}
        <Card className="p-4 space-y-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Type className="w-5 h-5" />
            إضافة نص
          </h3>

          <Input
            placeholder="أدخل النص"
            value={textOverlay}
            onChange={(e) => setTextOverlay(e.target.value)}
            className="bg-slate-700 border-slate-600"
          />

          <div>
            <label className="text-sm font-medium">لون النص</label>
            <div className="flex gap-2 mt-2">
              <input
                type="color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="w-12 h-10 rounded cursor-pointer"
              />
              <span className="text-xs text-gray-400 flex items-center">{textColor}</span>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">حجم النص</label>
            <Slider
              value={[textSize]}
              onValueChange={(val) => setTextSize(val[0])}
              min={12}
              max={72}
              step={2}
              className="mt-2"
            />
            <span className="text-xs text-gray-400">{textSize}px</span>
          </div>

          <Button
            onClick={handleAddText}
            disabled={isLoading || !textOverlay.trim()}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
          >
            <Type className="w-4 h-4 ml-2" />
            إضافة النص
          </Button>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 flex-wrap justify-center">
        <Button
          variant="outline"
          onClick={handleReset}
          disabled={isLoading}
          className="border-slate-600 hover:bg-slate-800"
        >
          <RotateCcw className="w-4 h-4 ml-2" />
          إعادة تعيين
        </Button>

        <Button
          variant="outline"
          onClick={handleDownload}
          disabled={isLoading}
          className="border-slate-600 hover:bg-slate-800"
        >
          <Download className="w-4 h-4 ml-2" />
          تحميل
        </Button>

        {onSave && (
          <Button
            onClick={handleSave}
            disabled={isLoading}
            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
          >
            حفظ الصورة
          </Button>
        )}

        {onClose && (
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="border-slate-600 hover:bg-slate-800"
          >
            إغلاق
          </Button>
        )}
      </div>

      {isLoading && (
        <div className="flex justify-center items-center gap-2 text-sm text-gray-400">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-pink-500"></div>
          جاري معالجة الصورة...
        </div>
      )}
    </div>
  );
}
