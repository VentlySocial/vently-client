import { encode } from 'blurhash';

export async function generateBlurHash(imageBlob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 32;  // We'll use a 32x32 canvas for the blurhash
      canvas.height = 32;
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        reject(new Error('Failed to get 2D context'));
        return;
      }

      ctx.drawImage(img, 0, 0, 32, 32);
      const imageData = ctx.getImageData(0, 0, 32, 32);
      const blurHash = encode(imageData.data, 32, 32, 4, 4);
      resolve(blurHash);
    };
    img.onerror = () => {
      reject(new Error('Failed to load image'));
    };
    img.src = URL.createObjectURL(imageBlob);
  });
}
