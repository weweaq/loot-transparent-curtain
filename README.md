# 🎭 Loot 透明幕布 - 手势交互视频展示

一个基于Canvas的交互式透明幕布效果，通过手势拖动打开幕布来查看背后的视频内容。支持多种交互模式和自定义视频上传。

## ✨ 功能特性

### 核心功能
- 🎯 **滑动模式** - 从起点到终点创建连续的透明切口
- ⭕ **圆形模式** - 在鼠标位置创建圆形透明区域
- 🎨 **画笔模式** - 沿鼠标轨迹绘制透明区域
- 📹 **视频上传** - 支持上传自定义视频作为背景
- 🎛️ **透明度调节** - 实时调整幕布透明度
- 🖱️ **鼠标和触摸支持** - 同时支持桌面和移动设备

### 交互特性
- 平滑的径向渐变边缘效果
- 实时响应鼠标/触摸移动
- 流畅的动画过渡
- 响应式设计

## 🚀 快速开始

### 安装

```bash
# 克隆仓库
git clone https://github.com/weweaq/loot-transparent-curtain.git
cd loot-transparent-curtain

# 启动本地服务器
python -m http.server 8000

# 或者使用 Node.js
npx http-server
```

### 使用

1. 打开浏览器，访问 `http://localhost:8000`
2. 选择交互模式
3. 拖动鼠标或手指打开幕布
4. 上传自己的视频来替换默认背景

## 📁 项目结构

```
loot-transparent-curtain/
├── index.html           # 主HTML文件
├── styles.css           # 样式文件
├── js/
│   ├── main.js          # 主应用程序
│   ├── curtain.js       # 幕布管理模块
│   └── gesture.js       # 手势识别模块
├── package.json         # 项目配置
└── README.md           # 说明文档
```

## 🎮 使用说明

### 交互模式

#### 🎯 滑动模式
- **操作**: 拖动鼠标从一个点到另一个点
- **效果**: 沿着拖动轨迹创建连续的透明圆形显示区域
- **场景**: 最接近视频中的效果

#### ⭕ 圆形模式
- **操作**: 移动鼠标
- **效果**: 在鼠标位置创建固定大小的圆形透明区域
- **场景**: 查看视频的特定部分

#### 🎨 画笔模式
- **操作**: ��动鼠标绘制
- **效果**: 沿鼠标轨迹添加多个透明区域
- **场景**: 自由绘制显示视频内容

### 控制面板

- **视频上传**: 上传MP4或其他视频格式
- **交互模式**: 切换三种交互模式
- **透明度调节**: 使用滑块调整幕布透明度（0-100%）
- **重置**: 清除所有显示的区域，重新显示完整幕布

## 🎨 自定义

### 调整幕布颜色

编辑 `js/curtain.js` 中的 `updateCurtainColor()` 方法：

```javascript
updateCurtainColor() {
    const alpha = (1 - this.opacity) * 0.7;
    // 改变这里的颜色值
    this.curtainColor = `rgba(255, 255, 255, ${alpha})`;
}
```

### 调整显示区域大小

编辑 `js/curtain.js` 中各模式的处理函数：

```javascript
handleCircleMode(data) {
    const size = 80; // 改变这个值
    // ...
}
```

### 更改默认视频

编辑 `js/main.js` 中的 `loadDefaultVideo()` 方法，替换视频源URL。

## 🛠️ 技术栈

- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **图形处理**: Canvas 2D
- **交互**: 鼠标事件和触摸事件
- **视频**: HTML5 Video API

## 📱 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- 移动浏览器 (iOS Safari, Chrome Mobile)

## 💡 高级技巧

### 使用摄像头作为背景

替换 `index.html` 中的视频源为:

```javascript
navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        this.videoElement.srcObject = stream;
    });
```

### 添加滤镜效果

在 `js/main.js` 中添加CSS滤镜:

```javascript
this.videoElement.style.filter = 'blur(2px) brightness(1.1)';
```

### 多点触摸支持

编辑 `js/gesture.js` 中的 `handleStart()` 方法以支持多个触摸点。

## 🐛 已知问题

- 某些旧浏览器可能不支持 `globalCompositeOperation: 'destination-out'`
- 大型视频文件可能导致内存问题
- 移动设备上的触摸延迟可能影响体验

## 📝 许可证

MIT License - 详见 LICENSE 文件

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📞 联系方式

- GitHub: [@weweaq](https://github.com/weweaq)
- 抖音链接: [原始效果演示](https://www.douyin.com/video/7643286481180405218)

## 🎓 学习资源

- [Canvas API 文档](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [HTML5 Video API](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/Using_HTML5_audio_and_video)
- [Touch Events](https://developer.mozilla.org/en-US/docs/Web/API/Touch_events)

---

**提示**: 如果项目对你有帮助，请给个 ⭐ Star 支持一下！