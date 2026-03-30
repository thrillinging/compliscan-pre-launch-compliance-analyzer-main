import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
interface PDFResult {
  success: boolean;
  filename: string;
}
export async function generateReportPDF(
  element: HTMLElement,
  reportId: string,
  url: string
): Promise<PDFResult> {
  if (!element) throw new Error('Target element not found');
  const timestamp = new Date().toISOString().slice(0, 10);
  const fileName = `CompliScan_Enterprise_Audit_${timestamp}.pdf`;
  // Enter capture mode with refined UI Plus styles
  element.classList.add('pdf-capture-mode');
  try {
    // Stabilization for high-fidelity rendering
    await new Promise(r => setTimeout(r, 1500));
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: 1024,
      onclone: (clonedDoc) => {
        // High fidelity adjustment: force accordions open for full report exposure
        const regions = clonedDoc.querySelectorAll('[role="region"], [data-state="closed"]');
        regions.forEach((el) => {
          (el as HTMLElement).style.display = 'block';
          (el as HTMLElement).style.height = 'auto';
          (el as HTMLElement).style.opacity = '1';
          (el as HTMLElement).style.visibility = 'visible';
          (el as HTMLElement).style.overflow = 'visible';
        });
      }
    });
    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const pdf = new jsPDF({
      orientation: 'p',
      unit: 'mm',
      format: 'a4',
      compress: true
    });
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    const pageHeight = pdf.internal.pageSize.getHeight();
    let heightLeft = pdfHeight;
    let position = 0;
    // Multi-page management
    pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, pdfHeight);
    heightLeft -= pageHeight;
    while (heightLeft > 0) {
      position = heightLeft - pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, pdfHeight);
      heightLeft -= pageHeight;
    }
    // Server-side distribution for audit trail
    const pdfBlob = pdf.output('blob');
    const reader = new FileReader();
    const base64Promise = new Promise<string>((resolve) => {
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.readAsDataURL(pdfBlob);
    });
    const pdfBase64 = await base64Promise;
    await fetch(`/api/reports/${reportId}/pdf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pdfBase64, filename: fileName })
    });
    // Local download trigger
    pdf.save(fileName);
    return { success: true, filename: fileName };
  } catch (error) {
    console.error('PDF Service Failure:', error);
    throw error;
  } finally {
    element.classList.remove('pdf-capture-mode');
  }
}