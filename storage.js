// =========================================
// storage.js - رفع واسترجاع الصور من Firebase Storage
// أسرع وأرخص من تخزين Base64 في Firestore
// =========================================

import { getStorage, ref, uploadString, getDownloadURL, deleteObject } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js';

// ✅ تهيئة Firebase Storage
const storage = getStorage(app);

// ✅ رفع الصورة إلى Firebase Storage
export async function uploadImageToStorage(imageBase64, coupleId, memoryId) {
  try {
    // ضغط الصورة أكثر قبل الرفع
    const compressedImage = await compressImageForStorage(imageBase64);
    
    // إنشاء مسار فريد للصورة
    const timestamp = Date.now();
    const imagePath = `couples/${coupleId}/memories/${memoryId}_${timestamp}.jpg`;
    const storageRef = ref(storage, imagePath);
    
    // رفع الصورة
    await uploadString(storageRef, compressedImage, 'data_url');
    
    // الحصول على رابط الصورة
    const downloadURL = await getDownloadURL(storageRef);
    
    console.log('✅ Image uploaded to Storage:', downloadURL);
    return {
      url: downloadURL,
      path: imagePath
    };
  } catch (error) {
    console.error('❌ Error uploading image:', error);
    throw error;
  }
}

// ✅ حذف الصورة من Firebase Storage
export async function deleteImageFromStorage(imagePath) {
  try {
    if (!imagePath) return;
    
    const storageRef = ref(storage, imagePath);
    await deleteObject(storageRef);
    console.log('✅ Image deleted from Storage:', imagePath);
  } catch (error) {
    console.error('❌ Error deleting image:', error);
    // لا نريد إيقاف حذف الذكرى إذا فشل حذف الصورة
  }
}

// ✅ ضغط الصورة قبل الرفع (أسرع وأقل جودة)
function compressImageForStorage(imageBase64) {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = imageBase64;
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;
      
      // ✅ أبعاد أصغر للسرعة
      const maxSize = 600; // 600px بدلاً من 800
      
      if (width > maxSize || height > maxSize) {
        if (width > height) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        } else {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }
      }
      
      canvas.width = width;
      canvas.height = height;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      
      // ✅ جودة أقل = حجم أصغر = سرعة أسرع
      const compressed = canvas.toDataURL('image/jpeg', 0.5);
      resolve(compressed);
    };
  });
}

// ✅ تحويل File إلى Base64 بسرعة
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
}