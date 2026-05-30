/**
 * 透明幕布管理模块
 * 处理幕布的绘制和交互
 */

class CurtainManager {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        
        // 设置Canvas大小
        this.resizeCanvas();
        
        // 幕布状态
        this.mode = 'slide'; // slide, circle, brush
        this.opacity = 0.3;
        this.revealed = new Map(); // 存储已打开的区域
        
        // 获取幕布颜色（半透明白色）
        this.curtainColor = 'rgba(255, 255, 255, 0.3)';
        
        // 窗口大小改变时重新绘制
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.draw();
        });
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    /**
     * 更新透明度
     */
    setOpacity(opacity) {
        this.opacity = Math.max(0, Math.min(1, opacity));
        this.updateCurtainColor();
        this.draw();
    }
    
    /**
     * 更新幕布颜色
     */
    updateCurtainColor() {
        const alpha = (1 - this.opacity) * 0.7; // 根据透明度调整幕布颜色的透明度
        this.curtainColor = `rgba(255, 255, 255, ${alpha})`;
    }
    
    /**
     * 设置交互模式
     */
    setMode(mode) {
        this.mode = mode;
        if (mode === 'slide') {
            this.revealed.clear();
        }
        this.draw();
    }
    
    /**
     * 处理鼠标/触摸移动
     */
    handleMove(data) {
        switch (this.mode) {
            case 'slide':
                this.handleSlideMode(data);
                break;
            case 'circle':
                this.handleCircleMode(data);
                break;
            case 'brush':
                this.handleBrushMode(data);
                break;
        }
    }
    
    /**
     * 滑动模式 - 从起点到当前点创建一个可见的"切口"
     */
    handleSlideMode(data) {
        // 清空之前的显示
        this.revealed.clear();
        
        // 创建一个线性渐变效果
        const distance = GestureHandler.getDistance(
            data.startX, data.startY,
            data.x, data.y
        );
        
        // 添加沿线的多个圆形显示区域
        const steps = Math.ceil(distance / 20);
        for (let i = 0; i <= steps; i++) {
            const t = steps > 0 ? i / steps : 0;
            const x = data.startX + (data.x - data.startX) * t;
            const y = data.startY + (data.y - data.startY) * t;
            
            this.revealed.set(`${i}`, {
                x: x,
                y: y,
                radius: 40 + Math.random() * 20,
                opacity: 1 - (i / steps) * 0.5
            });
        }
        
        this.draw();
    }
    
    /**
     * 圆形模式 - 在鼠标位置创建圆形透明区域
     */
    handleCircleMode(data) {
        const size = 80;
        this.revealed.set('circle', {
            x: data.x,
            y: data.y,
            radius: size,
            opacity: 1
        });
        
        this.draw();
    }
    
    /**
     * 画笔模式 - 沿着鼠标轨迹创建透明区域
     */
    handleBrushMode(data) {
        const brushSize = 50;
        const key = `brush_${Date.now()}_${Math.random()}`;
        
        // 检查是否已存在该笔刷点
        let maxBrushIndex = 0;
        this.revealed.forEach((value, key) => {
            if (key.startsWith('brush_')) {
                const index = parseInt(key.split('_')[1]);
                if (index > maxBrushIndex) maxBrushIndex = index;
            }
        });
        
        // 添加新的笔刷点
        this.revealed.set(`brush_${maxBrushIndex + 1}`, {
            x: data.x,
            y: data.y,
            radius: brushSize,
            opacity: 0.8
        });
        
        this.draw();
    }
    
    /**
     * 重置幕布
     */
    reset() {
        this.revealed.clear();
        this.draw();
    }
    
    /**
     * 绘制幕布
     */
    draw() {
        const ctx = this.ctx;
        const canvas = this.canvas;
        
        // 清空Canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 绘制整个幕布
        ctx.fillStyle = this.curtainColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // 使用globalCompositeOperation来创建透明效果
        ctx.globalCompositeOperation = 'destination-out';
        
        // 绘制已显示的区域
        this.revealed.forEach((area) => {
            // 创建径向渐变以获得平滑的边缘
            const gradient = ctx.createRadialGradient(
                area.x, area.y, 0,
                area.x, area.y, area.radius
            );
            
            gradient.addColorStop(0, `rgba(0, 0, 0, ${area.opacity})`);
            gradient.addColorStop(0.7, `rgba(0, 0, 0, ${area.opacity * 0.5})`);
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(area.x, area.y, area.radius, 0, Math.PI * 2);
            ctx.fill();
        });
        
        // 恢复默认的合成操作
        ctx.globalCompositeOperation = 'source-over';
    }
    
    /**
     * 获取当前状态
     */
    getState() {
        return {
            mode: this.mode,
            opacity: this.opacity,
            revealedCount: this.revealed.size
        };
    }
}