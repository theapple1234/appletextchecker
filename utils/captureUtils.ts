import html2canvas from 'html2canvas';

export const captureEditor = async (elementId: string, fileName: string = 'my-writing.png') => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id ${elementId} not found`);
    return;
  }

  try {
    const canvas = await html2canvas(element, {
      scale: 2, // Higher resolution
      backgroundColor: '#fdfbf7', // Match paper color
      useCORS: true,
      logging: false,
    });

    const link = document.createElement('a');
    link.download = fileName;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (err) {
    console.error("Capture failed:", err);
    alert("Failed to capture image. Please try again.");
  }
};