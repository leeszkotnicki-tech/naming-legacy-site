import { GeneratedName } from '@/types/names';

// Function to download data as a text file
export function downloadAsText(names: GeneratedName[], filename: string = 'random-names.txt') {
  const content = names.map(name => name.name).join('\n');
  const blob = new Blob([content], { type: 'text/plain' });
  downloadBlob(blob, filename);
}

// Function to download data as CSV
export function downloadAsCSV(names: GeneratedName[], filename: string = 'random-names.csv') {
  const headers = ['Name', 'Gender', 'Syllables', 'Meaning', 'Origin'];
  const csvContent = [
    headers.join(','),
    ...names.map(name => [
      `"${name.name}"`,
      `"${name.gender || ''}"`,
      `"${name.syllables || ''}"`,
      `"${name.meaning || ''}"`,
      `"${name.origin || ''}"`
    ].join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv' });
  downloadBlob(blob, filename);
}

// Helper function to trigger file download
function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Function to copy text to clipboard
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const result = document.execCommand('copy');
      document.body.removeChild(textArea);
      return result;
    }
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}

// Function to create shareable text
export function createShareText(names: GeneratedName[]): string {
  const nameList = names.map(name => `• ${name.name}`).join('\n');
  return `Check out these awesome baby names I discovered:\n\n${nameList}\n\nDiscovered with Naming Legacy - randomnamechaos.com`;
}
