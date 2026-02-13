// image-worker.js - كود الضغط في خلفية منفصلة
self.onmessage = function(e) {
    const file = e.data;
    const reader = new FileReader();
    
    reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        
        img.onload = () => {
            // ✅ ضغط قوي للصور الكبيرة
            let width = img.width;
            let height = img.height;
            const maxSize = 800; // 800 بكسل بس!
            
            if (width > maxSize || height > maxSize) {
                if (width > height) {
                    height = Math.round((height * maxSize) / width);
                    width = maxSize;
                } else {
                    width = Math.round((width * maxSize) / height);
                    height = maxSize;
                }
            }
            
            const canvas = new OffscreenCanvas(width, height);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            
            // ✅ جودة 60% - حجم صغير جداً
            canvas.convertToBlob({ type: 'image/jpeg', quality: 0.6 })
                .then(blob => {
                    const reader = new FileReader();
                    reader.readAsDataURL(blob);
                    reader.onloadend = () => {
                        self.postMessage({
                            success: true,
                            data: reader.result,
                            size: blob.size
                        });
                    };
                });
        };
    };
    
    reader.readAsDataURL(file);
};