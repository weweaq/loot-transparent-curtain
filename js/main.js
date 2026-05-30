/**
 * 主应用程序
 * 整合手势识别和幕布管理
 */

class LootCurtainApp {
    constructor() {
        this.canvas = document.getElementById('curtainCanvas');
        this.videoElement = document.getElementById('backgroundVideo');
        this.videoInput = document.getElementById('videoUpload');
        this.opacitySlider = document.getElementById('opacitySlider');
        this.opacityValue = document.getElementById('opacityValue');
        this.uploadStatus = document.getElementById('uploadStatus');
        this.resetBtn = document.getElementById('resetBtn');
        this.modeButtons = document.querySelectorAll('.mode-btn');
        
        // 初始化管理器
        this.gesture = new GestureHandler(this.canvas);
        this.curtain = new CurtainManager(this.canvas);
        
        this.init();
    }
    
    init() {
        // 设置手势回调
        this.gesture.onMove = (data) => this.handleGestureMove(data);
        this.gesture.onStart = (data) => this.handleGestureStart(data);
        this.gesture.onEnd = (data) => this.handleGestureEnd(data);
        
        // 视频上传处理
        this.videoInput.addEventListener('change', (e) => this.handleVideoUpload(e));
        
        // 透明度控制
        this.opacitySlider.addEventListener('input', (e) => this.handleOpacityChange(e));
        
        // 模式切换
        this.modeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleModeChange(e));
        });
        
        // 重置按钮
        this.resetBtn.addEventListener('click', () => this.handleReset());
        
        // 初始绘制
        this.curtain.draw();
        
        // 加载默认视频或使用摄像头
        this.loadDefaultVideo();
        
        console.log('✨ Loot 透明幕布应用已启动');
    }
    
    /**
     * 加载默认视频
     */
    loadDefaultVideo() {
        // 尝试使用本地视频或生成示例视频
        // 如果没有视频源，可以使用Canvas创建一个渐变背景
        const canvas = document.createElement('canvas');
        canvas.width = 1280;
        canvas.height = 720;
        
        const ctx = canvas.getContext('2d');
        
        // 创建海洋般的渐变背景
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#1e3a8a'); // 深蓝
        gradient.addColorStop(0.5, '#0369a1'); // 天蓝
        gradient.addColorStop(1, '#06b6d4'); // 青色
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // 添加一些文字
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.font = 'bold 60px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🌊 海洋背景视频', canvas.width / 2, canvas.height / 2 - 50);
        ctx.font = '20px Arial';
        ctx.fillText('上传你自己的视频', canvas.width / 2, canvas.height / 2 + 50);
        
        // 将Canvas转换为视频源
        const blob = new Promise(resolve => canvas.toBlob(resolve));
        blob.then(blob => {
            const url = URL.createObjectURL(blob);
            this.videoElement.src = url;
            this.uploadStatus.textContent = '✨ 已加载默认背景视频';
        });
    }
    
    /**
     * 处理视频上传
     */
    handleVideoUpload(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        // 验证文件类型
        if (!file.type.startsWith('video/')) {
            alert('请上传视频文件');
            return;
        }
        
        // 创建文件URL
        const url = URL.createObjectURL(file);
        this.videoElement.src = url;
        
        this.uploadStatus.textContent = `📹 已上传: ${file.name}`;
        console.log('视频已加载:', file.name);
    }
    
    /**
     * 处理手势移动
     */
    handleGestureMove(data) {
        this.curtain.handleMove(data);
    }
    
    /**
     * 处理手势开始
     */
    handleGestureStart(data) {
        // 可以添加一些视觉反馈
        this.canvas.style.opacity = '0.9';
    }
    
    /**
     * 处理手势结束
     */
    handleGestureEnd(data) {
        // 恢复不透明度
        this.canvas.style.opacity = '1';
    }
    
    /**
     * 处理透明度变化
     */
    handleOpacityChange(e) {
        const value = parseInt(e.target.value);
        const opacity = value / 100;
        
        this.curtain.setOpacity(opacity);
        this.opacityValue.textContent = `${value}%`;
    }
    
    /**
     * 处理模式切换
     */
    handleModeChange(e) {
        const mode = e.target.dataset.mode;
        
        // 更新按钮状态
        this.modeButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        // 切换模式
        this.curtain.setMode(mode);
        
        // 更新状态提示
        const modeNames = {
            'slide': '🎯 滑动模式 - 拖动鼠标打开幕布',
            'circle': '⭕ 圆形模式 - 圆形显示区域',
            'brush': '🎨 画笔模式 - 沿轨迹绘制'
        };
        
        this.uploadStatus.textContent = modeNames[mode];
        console.log('切换模式:', mode);
    }
    
    /**
     * 处理重置
     */
    handleReset() {
        this.curtain.reset();
        this.uploadStatus.textContent = '🔄 已重置，拖动屏幕打开幕布';
        
        // 添加重置动画
        this.resetBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.resetBtn.style.transform = 'scale(1)';
        }, 100);
    }
}

// 应用启动
document.addEventListener('DOMContentLoaded', () => {
    const app = new LootCurtainApp();
    window.app = app; // 便于调试
});