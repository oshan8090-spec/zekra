// =========================================
// notifications.js - نظام إشعارات وتحسينات UX
// =========================================

// ✅ إضافة CSS للإشعارات
const style = document.createElement('style');
style.textContent = `
    .notification-container {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 10px;
        pointer-events: none;
    }

    .notification {
        background: white;
        color: #333;
        padding: 15px 25px;
        border-radius: 15px;
        box-shadow: 0 5px 20px rgba(212,74,94,0.15);
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideIn 0.3s ease;
        border-right: 5px solid #d44a5e;
        max-width: 350px;
        pointer-events: auto;
        border: 2px solid #ffe4e9;
    }

    .notification.success { border-right-color: #28a745; }
    .notification.error { border-right-color: #dc3545; }
    .notification.warning { border-right-color: #ffc107; }

    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    .skeleton-card {
        background: white;
        border-radius: 20px;
        padding: 20px;
        margin-bottom: 20px;
        border: 1px solid #ffe4e9;
        animation: pulse 1.5s ease-in-out infinite;
    }

    .skeleton-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 15px;
    }

    .skeleton-date, .skeleton-author {
        width: 150px;
        height: 30px;
        background: #f0f0f0;
        border-radius: 50px;
    }

    .skeleton-author { width: 100px; }
    .skeleton-text { width: 100%; height: 80px; background: #f0f0f0; border-radius: 15px; margin-bottom: 15px; }
    .skeleton-image { width: 100%; height: 200px; background: #f0f0f0; border-radius: 15px; }

    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.6; }
    }

    .scroll-top-btn {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #d44a5e;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        box-shadow: 0 4px 15px rgba(212,74,94,0.3);
        transition: 0.3s;
        z-index: 999;
        border: 2px solid white;
    }

    .scroll-top-btn:hover {
        background: #b33a4c;
        transform: translateY(-5px);
        box-shadow: 0 6px 20px rgba(212,74,94,0.4);
    }

    .scroll-top-btn.show { display: flex; animation: bounce 0.5s ease; }

    @keyframes bounce {
        0% { transform: scale(0); }
        70% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }

    .confirm-dialog {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10001;
        animation: fadeIn 0.3s ease;
    }

    .confirm-content {
        background: white;
        padding: 30px;
        border-radius: 25px;
        max-width: 400px;
        width: 90%;
        text-align: center;
        animation: slideUp 0.3s ease;
        border: 2px solid #ffe4e9;
    }

    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { transform: translateY(50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
`;

document.head.appendChild(style);

// ✅ حاوية الإشعارات
const notificationContainer = document.createElement('div');
notificationContainer.className = 'notification-container';
document.body.appendChild(notificationContainer);

// ✅ دالة عرض الإشعارات
export function showNotification(message, type = 'info', duration = 3000) {
    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
    const titles = { success: 'تم بنجاح', error: 'خطأ', warning: 'تنبيه', info: 'تنبيه' };

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div style="font-size: 24px;">${icons[type]}</div>
        <div style="flex:1;">
            <div style="font-weight:700; margin-bottom:5px;">${titles[type]}</div>
            <div style="font-size:14px; color:#666;">${message}</div>
        </div>
        <button class="notification-close" style="background:none; border:none; color:#999; cursor:pointer; font-size:18px;">&times;</button>
    `;

    notification.querySelector('.notification-close').onclick = () => notification.remove();
    notificationContainer.appendChild(notification);
    setTimeout(() => notification.remove(), duration);
}

// ✅ دالة سكليتون لودينج
export function showSkeletonLoader(count = 3) {
    let html = '';
    for (let i = 0; i < count; i++) {
        html += `<div class="skeleton-card">
            <div class="skeleton-header">
                <div class="skeleton-date"></div>
                <div class="skeleton-author"></div>
            </div>
            <div class="skeleton-text"></div>
            <div class="skeleton-image"></div>
        </div>`;
    }
    return html;
}

// ✅ زر التمرير للأعلى
export function initScrollTopButton() {
    const btn = document.createElement('button');
    btn.className = 'scroll-top-btn';
    btn.innerHTML = '↑';
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        btn.classList.toggle('show', window.scrollY > 300);
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ✅ نافذة تأكيد الحذف
export function showDeleteConfirmation(memoryText, onConfirm) {
    const overlay = document.createElement('div');
    overlay.className = 'confirm-dialog';
    overlay.innerHTML = `
        <div class="confirm-content">
            <div style="font-size: 48px; margin-bottom: 20px;">🗑️</div>
            <h3 style="color: #d44a5e; margin-bottom: 15px;">حذف الذكرى</h3>
            <p style="color: #666; margin-bottom: 25px;">
                هل أنت متأكد من حذف هذه الذكرى؟
                <span style="display:block; margin-top:10px; padding:10px; background:#fff5f7; border-radius:15px; color:#d44a5e;">
                    "${memoryText.substring(0, 50)}${memoryText.length > 50 ? '...' : ''}"
                </span>
            </p>
            <div style="display: flex; gap: 15px;">
                <button id="cancelDelete" style="flex:1; padding:12px; border:2px solid #d44a5e; background:white; color:#d44a5e; border-radius:50px; cursor:pointer;">إلغاء</button>
                <button id="confirmDelete" style="flex:1; padding:12px; background:#d44a5e; color:white; border:none; border-radius:50px; cursor:pointer;">حذف</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById('cancelDelete').onclick = () => overlay.remove();
    document.getElementById('confirmDelete').onclick = async () => {
        overlay.remove();
        await onConfirm();
    };
    overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
}