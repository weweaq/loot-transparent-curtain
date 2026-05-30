/**
 * 手势识别模块
 * 处理鼠标和触摸事件
 */

class GestureHandler {
    constructor(canvas) {
        this.canvas = canvas;
        this.isPressed = false;
        this.currentX = 0;
        this.currentY = 0;
        this.startX = 0;
        this.startY = 0;
        this.deltaX = 0;
        this.deltaY = 0;
        
        // 回调函数
        this.onMove = null;
        this.onStart = null;
        this.onEnd = null;
        
        this.init();
    }
    
    init() {
        // 鼠标事件
        this.canvas.addEventListener('mousedown', (e) => this.handleStart(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleMove(e));
        this.canvas.addEventListener('mouseup', (e) => this.handleEnd(e));
        this.canvas.addEventListener('mouseleave', (e) => this.handleEnd(e));
        
        // 触摸事件
        this.canvas.addEventListener('touchstart', (e) => this.handleStart(e));
        this.canvas.addEventListener('touchmove', (e) => this.handleMove(e), { passive: false });
        this.canvas.addEventListener('touchend', (e) => this.handleEnd(e));
        this.canvas.addEventListener('touchcancel', (e) => this.handleEnd(e));
    }
    
    handleStart(e) {
        e.preventDefault();
        this.isPressed = true;
        
        const pos = this.getPosition(e);
        this.startX = pos.x;
        this.startY = pos.y;
        this.currentX = pos.x;
        this.currentY = pos.y;
        
        if (this.onStart) {
            this.onStart({ x: this.currentX, y: this.currentY });
        }
    }
    
    handleMove(e) {
        if (!this.isPressed) return;
        
        e.preventDefault();
        const pos = this.getPosition(e);
        
        this.deltaX = pos.x - this.currentX;
        this.deltaY = pos.y - this.currentY;
        
        this.currentX = pos.x;
        this.currentY = pos.y;
        
        if (this.onMove) {
            this.onMove({
                x: this.currentX,
                y: this.currentY,
                deltaX: this.deltaX,
                deltaY: this.deltaY,
                startX: this.startX,
                startY: this.startY
            });
        }
    }
    
    handleEnd(e) {
        if (!this.isPressed) return;
        
        e.preventDefault();
        this.isPressed = false;
        
        if (this.onEnd) {
            this.onEnd({
                x: this.currentX,
                y: this.currentY,
                startX: this.startX,
                startY: this.startY
            });
        }
    }
    
    getPosition(e) {
        let x, y;
        
        if (e.touches && e.touches.length > 0) {
            // 触摸事件
            const touch = e.touches[0];
            x = touch.clientX;
            y = touch.clientY;
        } else {
            // 鼠标事件
            x = e.clientX;
            y = e.clientY;
        }
        
        // 转换为Canvas坐标
        const rect = this.canvas.getBoundingClientRect();
        x = x - rect.left;
        y = y - rect.top;
        
        return { x, y };
    }
    
    /**
     * 获取两点之间的距离
     */
    static getDistance(x1, y1, x2, y2) {
        return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    }
    
    /**
     * 获取两点之间的角度
     */
    static getAngle(x1, y1, x2, y2) {
        return Math.atan2(y2 - y1, x2 - x1);
    }
}