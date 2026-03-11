import jsPDF from 'jspdf';

interface PDFExportData {
  originalContent: string;
  rewrittenContent: string;
  platformId: string;
  imageUrl?: string;
  createdAt: Date;
}

const PLATFORM_LABELS: Record<string, string> = {
  blog: "مدونة",
  facebook: "فيسبوك",
  instagram: "إنستجرام",
  twitter: "تويتر",
  linkedin: "لينكدإن",
};

export async function exportToPDF(data: PDFExportData) {
  try {
    const doc = new jsPDF({
      orientation: 'p',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    const contentWidth = pageWidth - margin * 2;
    let yPosition = margin;

    // Set RTL support
    doc.setLanguage('ar');

    // Header
    doc.setFontSize(24);
    doc.setTextColor(200, 0, 100);
    doc.text('تقرير إعادة الصياغة', margin, yPosition, { align: 'right' });
    yPosition += 15;

    // Platform and Date
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text(`المنصة: ${PLATFORM_LABELS[data.platformId] || data.platformId}`, margin, yPosition, { align: 'right' });
    yPosition += 7;
    doc.text(`التاريخ: ${new Date(data.createdAt).toLocaleDateString('ar-EG')}`, margin, yPosition, { align: 'right' });
    yPosition += 15;

    // Original Content Section
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('المحتوى الأصلي:', margin, yPosition, { align: 'right' });
    yPosition += 8;

    doc.setFontSize(11);
    doc.setTextColor(80, 80, 80);
    const originalLines = doc.splitTextToSize(data.originalContent, contentWidth);
    doc.text(originalLines, margin, yPosition, { align: 'right' });
    yPosition += originalLines.length * 5 + 10;

    // Check if we need a new page
    if (yPosition > pageHeight - 50) {
      doc.addPage();
      yPosition = margin;
    }

    // Rewritten Content Section
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('المحتوى المعاد صياغته:', margin, yPosition, { align: 'right' });
    yPosition += 8;

    doc.setFontSize(11);
    doc.setTextColor(80, 80, 80);
    const rewrittenLines = doc.splitTextToSize(data.rewrittenContent, contentWidth);
    doc.text(rewrittenLines, margin, yPosition, { align: 'right' });
    yPosition += rewrittenLines.length * 5 + 15;

    // Check if we need a new page for image
    if (data.imageUrl && yPosition > pageHeight - 100) {
      doc.addPage();
      yPosition = margin;
    }

    // Image Section
    if (data.imageUrl) {
      doc.setFontSize(14);
      doc.setTextColor(0, 0, 0);
      doc.text('الصورة المولدة:', margin, yPosition, { align: 'right' });
      yPosition += 10;

      try {
        // Load and add image
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          const imgWidth = contentWidth;
          const imgHeight = (img.height * imgWidth) / img.width;

          if (yPosition + imgHeight > pageHeight - margin) {
            doc.addPage();
            yPosition = margin;
          }

          doc.addImage(img, 'PNG', margin, yPosition, imgWidth, imgHeight);
        };
        img.src = data.imageUrl;
      } catch (error) {
        console.error('Error loading image:', error);
      }
    }

    // Save PDF
    const filename = `transformation-${Date.now()}.pdf`;
    doc.save(filename);
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('فشل في إنشاء ملف PDF');
  }
}
