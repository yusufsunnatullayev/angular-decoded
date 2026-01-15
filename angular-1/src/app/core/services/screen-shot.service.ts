import { Injectable, signal } from '@angular/core';
import { toPng } from 'html-to-image';

@Injectable({
  providedIn: 'root',
})
export class ScreenshotService {
  capturedImage = signal<string | null>(null);

  async captureSelection(): Promise<boolean> {
    return new Promise((resolve) => {
      // --- 1. Create UI Elements ---

      // Main Overlay (Desktop)
      const overlay = document.createElement('div');
      Object.assign(overlay.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100vw',
        height: '100vh',
        zIndex: '99999',
        backgroundColor: 'rgba(0,0,0,0.4)',
        cursor: 'crosshair',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '40px',
      });

      // "Full Screen" Button
      const fullScreenBtn = document.createElement('button');
      fullScreenBtn.innerText = "To'liq ekranni screenshot qilish";
      Object.assign(fullScreenBtn.style, {
        position: 'fixed',
        bottom: '30px',
        right: '50px',
        backgroundColor: '#fff',
        color: '#000',
        border: 'none',
        borderRadius: '8px',
        padding: '8px 16px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'transform 0.1s',
        pointerEvents: 'auto',
      });

      fullScreenBtn.onmouseenter = () => (fullScreenBtn.style.transform = 'scale(1.01)');
      fullScreenBtn.onmouseleave = () => (fullScreenBtn.style.transform = 'scale(1)');

      // Selection Box
      const selectionBox = document.createElement('div');
      Object.assign(selectionBox.style, {
        border: '2px dashed #fff',
        backgroundColor: 'rgba(255,255,255,0.2)',
        position: 'absolute',
        display: 'none',
        pointerEvents: 'auto',
      });

      // Append elements
      overlay.appendChild(fullScreenBtn);
      overlay.appendChild(selectionBox);
      document.body.appendChild(overlay);

      // --- 2. Logic Helpers ---

      const cleanup = () => {
        overlay.removeEventListener('mousedown', onMouseDown);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('touchend', onTouchEnd);
        fullScreenBtn.onclick = null;
        if (document.body.contains(overlay)) {
          document.body.removeChild(overlay);
        }
      };

      // --- 3. Full Screen Button Logic ---
      fullScreenBtn.onclick = async (e) => {
        e.stopPropagation();
        cleanup();

        try {
          const dataUrl = await toPng(document.body, {
            // height: Math.max(document.body.scrollHeight, window.innerHeight),
            pixelRatio: window.devicePixelRatio,
          });
          this.capturedImage.set(dataUrl);
          resolve(true);
        } catch (err) {
          console.error(err);
          resolve(false);
        }
      };

      // --- 4. Drag-to-Select Logic ---
      let startX = 0,
        startY = 0,
        isDragging = false;

      const onMouseDown = (e: MouseEvent) => {
        if ((e.target as HTMLElement).closest('button')) return;

        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        Object.assign(selectionBox.style, {
          left: `${startX}px`,
          top: `${startY}px`,
          width: '0px',
          height: '0px',
          display: 'block',
        });
      };

      const onMouseMove = (e: MouseEvent) => {
        if (!isDragging) return;
        const currentX = e.clientX;
        const currentY = e.clientY;
        const width = Math.abs(currentX - startX);
        const height = Math.abs(currentY - startY);
        const left = Math.min(currentX, startX);
        const top = Math.min(currentY, startY);

        Object.assign(selectionBox.style, {
          width: `${width}px`,
          height: `${height}px`,
          left: `${left}px`,
          top: `${top}px`,
        });
      };

      const onTouchMove = (e: TouchEvent) => {
        if (!isDragging) return;
        const touch = e.touches[0];
        const currentX = touch.clientX;
        const currentY = touch.clientY;
        const width = Math.abs(currentX - startX);
        const height = Math.abs(currentY - startY);
        const left = Math.min(currentX, startX);
        const top = Math.min(currentY, startY);

        Object.assign(selectionBox.style, {
          width: `${width}px`,
          height: `${height}px`,
          left: `${left}px`,
          top: `${top}px`,
        });
      };

      const onMouseUp = async (e: MouseEvent) => {
        if (!isDragging) return;
        isDragging = false;

        const rect = selectionBox.getBoundingClientRect();
        cleanup();

        if (rect.width < 5 || rect.height < 5) {
          resolve(false);
          return;
        }

        try {
          const dataUrl = await toPng(document.body, {
            height: Math.max(document.body.scrollHeight, window.innerHeight),
            pixelRatio: window.devicePixelRatio,
          });
          const img = new Image();
          img.src = dataUrl;
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const scale = window.devicePixelRatio;
            canvas.width = rect.width * scale;
            canvas.height = rect.height * scale;
            const ctx = canvas.getContext('2d');

            if (ctx) {
              ctx.drawImage(
                img,
                (rect.left + window.scrollX) * scale,
                (rect.top + window.scrollY) * scale,
                rect.width * scale,
                rect.height * scale,
                0,
                0,
                canvas.width,
                canvas.height
              );
              this.capturedImage.set(canvas.toDataURL('image/png'));
              resolve(true);
            } else {
              resolve(false);
            }
          };
        } catch (err) {
          console.error(err);
          resolve(false);
        }
      };

      const onTouchEnd = async (e: TouchEvent) => {
        if (!isDragging) return;
        isDragging = false;

        const rect = selectionBox.getBoundingClientRect();
        cleanup();

        if (rect.width < 5 || rect.height < 5) {
          resolve(false);
          return;
        }

        try {
          const dataUrl = await toPng(document.body, {
            height: Math.max(document.body.scrollHeight, window.innerHeight),
            pixelRatio: window.devicePixelRatio,
          });
          const img = new Image();
          img.src = dataUrl;
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const scale = window.devicePixelRatio;
            canvas.width = rect.width * scale;
            canvas.height = rect.height * scale;
            const ctx = canvas.getContext('2d');

            if (ctx) {
              ctx.drawImage(
                img,
                (rect.left + window.scrollX) * scale,
                (rect.top + window.scrollY) * scale,
                rect.width * scale,
                rect.height * scale,
                0,
                0,
                canvas.width,
                canvas.height
              );
              this.capturedImage.set(canvas.toDataURL('image/png'));
              resolve(true);
            } else {
              resolve(false);
            }
          };
        } catch (err) {
          console.error(err);
          resolve(false);
        }
      };

      // Attach Listeners
      overlay.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchend', onTouchEnd);
    });
  }
}
