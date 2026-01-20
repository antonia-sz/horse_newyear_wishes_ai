// 祝福语将通过 API 动态生成
let wishes = [];

// 祝福语对应的 emoji 列表
const wishEmojis = ['🐍', '💰', '❤️', '🌟', '🎓', '💕', '🏠', '✨'];

// API 配置 - 调用本地后端接口
const API_URL = '/api/wishes';

const fallingItems = ['🧧', '💮', '🎊', '✨', '🏮', '💰', '🎉', '❤️', '🎆', '🎇'];
const fireworkColors = ['#ff0000', '#ffd700', '#ff69b4', '#ff4500', '#ffff00', '#ff6347', '#ffa500', '#ff1493'];

const homePage = document.getElementById('homePage');
const wishesPage = document.getElementById('wishesPage');
const nameInput = document.getElementById('nameInput');
const submitBtn = document.getElementById('submitBtn');
const displayName = document.getElementById('displayName');
const wishesContainer = document.getElementById('wishesContainer');
const backBtn = document.getElementById('backBtn');
const shareModal = document.getElementById('shareModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const copyBtn = document.getElementById('copyBtn');

// 创建飘落效果
function createFallingItem() {
    const item = document.createElement('div');
    item.className = 'falling-item';
    item.textContent = fallingItems[Math.floor(Math.random() * fallingItems.length)];
    item.style.left = Math.random() * 100 + 'vw';
    item.style.animationDuration = (Math.random() * 3 + 4) + 's';
    document.body.appendChild(item);
    
    setTimeout(() => item.remove(), 7000);
}

// 创建金币飘落
function createGoldCoin() {
    const coin = document.createElement('div');
    coin.className = 'gold-coin';
    coin.style.left = Math.random() * 100 + 'vw';
    coin.style.top = '-30px';
    coin.style.animationDuration = (Math.random() * 2 + 3) + 's';
    document.body.appendChild(coin);
    
    setTimeout(() => coin.remove(), 5000);
}

// 增强版烟花效果
function createFirework(x, y) {
    const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    const particleCount = 20 + Math.floor(Math.random() * 15);
    
    // 创建爆炸光晕
    const glow = document.createElement('div');
    glow.className = 'firework-glow';
    glow.style.left = (x - 30) + 'px';
    glow.style.top = (y - 30) + 'px';
    glow.style.width = '60px';
    glow.style.height = '60px';
    glow.style.background = `radial-gradient(circle, ${color}66, transparent)`;
    document.body.appendChild(glow);
    setTimeout(() => glow.remove(), 800);
    
    // 创建烟花粒子
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.backgroundColor = color;
        particle.style.boxShadow = `0 0 6px ${color}, 0 0 12px ${color}`;
        
        // 随机方向和距离
        const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5;
        const distance = 80 + Math.random() * 80;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        particle.style.animation = `particleExplode 1.2s ease-out forwards`;
        particle.style.transform = `translate(${tx}px, ${ty}px)`;
        
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1200);
    }
    
    // 创建闪烁星星
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = (x + (Math.random() - 0.5) * 150) + 'px';
            sparkle.style.top = (y + (Math.random() - 0.5) * 150) + 'px';
            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 600);
        }, i * 50);
    }
}

// 创建烟花尾迹上升效果
function createFireworkWithTrail(targetX, targetY) {
    const startY = window.innerHeight;
    const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    
    // 创建上升尾迹
    const trail = document.createElement('div');
    trail.className = 'firework-trail';
    trail.style.left = targetX + 'px';
    trail.style.top = startY + 'px';
    trail.style.backgroundColor = color;
    trail.style.boxShadow = `0 0 10px ${color}`;
    document.body.appendChild(trail);
    
    // 上升动画
    let currentY = startY;
    const riseInterval = setInterval(() => {
        currentY -= 15;
        trail.style.top = currentY + 'px';
        
        if (currentY <= targetY) {
            clearInterval(riseInterval);
            trail.remove();
            createFirework(targetX, targetY);
        }
    }, 20);
    
    setTimeout(() => {
        clearInterval(riseInterval);
        trail.remove();
    }, 2000);
}

// 连续烟花表演
function fireworkShow() {
    const positions = [
        { x: window.innerWidth * 0.2, y: window.innerHeight * 0.25 },
        { x: window.innerWidth * 0.5, y: window.innerHeight * 0.2 },
        { x: window.innerWidth * 0.8, y: window.innerHeight * 0.3 },
        { x: window.innerWidth * 0.3, y: window.innerHeight * 0.35 },
        { x: window.innerWidth * 0.7, y: window.innerHeight * 0.25 },
        { x: window.innerWidth * 0.4, y: window.innerHeight * 0.15 },
        { x: window.innerWidth * 0.6, y: window.innerHeight * 0.4 },
    ];
    
    positions.forEach((pos, index) => {
        setTimeout(() => {
            createFireworkWithTrail(pos.x, pos.y);
        }, index * 400);
    });
}

// 生成祝福卡片
function generateWishes(name) {
    wishesContainer.innerHTML = '';
    wishes.forEach((wish, index) => {
        const card = document.createElement('div');
        card.className = 'wish-card';
        card.innerHTML = `
            <p class="wish-text">
                <span class="wish-emoji">${wish.emoji}</span>
                亲爱的${name}，${wish.text}
            </p>
        `;
        wishesContainer.appendChild(card);
    });
}

let wishesFireworkInterval = null;
let wishesFallingInterval = null;
let wishesCoinInterval = null;

// 按钮状态管理
let isLoading = false;
let wishesReady = false;
let currentName = '';

// 调用后端 API 生成祝福语
async function fetchWishes(name) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name })
    });
    
    if (!response.ok) {
        throw new Error('API 请求失败');
    }
    
    const data = await response.json();
    console.log('=== API 返回 ===', data);
    return data.content;
}

// 解析 API 返回的祝福语
function parseWishes(content) {
    const wishTexts = content.split('$$').map(text => text.trim()).filter(text => text.length > 0);
    return wishTexts.map((text, index) => ({
        emoji: wishEmojis[index % wishEmojis.length],
        text: text
    }));
}

// 更新按钮状态
function updateButtonState(state) {
    switch (state) {
        case 'loading':
            submitBtn.textContent = '🔮 正在想祝福语...';
            submitBtn.disabled = true;
            submitBtn.classList.add('loading');
            break;
        case 'ready':
            submitBtn.textContent = '🎁 收取祝福';
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
            submitBtn.classList.add('ready');
            break;
        case 'default':
            submitBtn.textContent = '🎊 送出祝福 🎊';
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading', 'ready');
            break;
    }
}

// 显示祝福页面
function showWishesPage() {
    displayName.textContent = currentName;
    generateWishes(currentName);

    // 切换页面
    homePage.style.display = 'none';
    wishesPage.style.display = 'block';

    // 触发烟花表演
    fireworkShow();
    
    // 持续烟花效果
    wishesFireworkInterval = setInterval(() => {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight * 0.5;
        createFireworkWithTrail(x, y);
    }, 2000);

    // 开始飘落效果
    wishesFallingInterval = setInterval(createFallingItem, 400);
    
    // 金币飘落
    wishesCoinInterval = setInterval(createGoldCoin, 1500);
    
    // 滚动到顶部
    window.scrollTo(0, 0);
    
    // 祝福语显示结束后弹出分享弹窗（5秒后）
    setTimeout(() => {
        showShareModal();
    }, 5000);
}

// 提交按钮点击事件
submitBtn.addEventListener('click', async function() {
    const name = nameInput.value.trim();
    if (!name) {
        alert('请输入你的名字哦~ 🥺');
        return;
    }

    // 如果祝福语已准备好，直接显示
    if (wishesReady && currentName === name) {
        showWishesPage();
        return;
    }

    // 如果正在加载中，不做任何操作
    if (isLoading) {
        return;
    }

    // 开始加载
    isLoading = true;
    wishesReady = false;
    currentName = name;
    updateButtonState('loading');

    try {
        const content = await fetchWishes(name);
        wishes = parseWishes(content);
        
        // 确保至少有祝福语
        if (wishes.length === 0) {
            throw new Error('未能生成祝福语');
        }
        
        wishesReady = true;
        updateButtonState('ready');
        
        // 触发一个小烟花庆祝
        createFirework(window.innerWidth * 0.5, window.innerHeight * 0.3);
        
    } catch (error) {
        console.error('生成祝福语失败:', error);
        alert('生成祝福语失败，请稍后重试~ 😢');
        updateButtonState('default');
        isLoading = false;
    }
});

// 返回按钮点击事件
backBtn.addEventListener('click', function() {
    // 清除定时器
    if (wishesFireworkInterval) clearInterval(wishesFireworkInterval);
    if (wishesFallingInterval) clearInterval(wishesFallingInterval);
    if (wishesCoinInterval) clearInterval(wishesCoinInterval);
    
    wishesPage.style.display = 'none';
    homePage.style.display = 'flex';
    nameInput.value = '';
    
    // 重置状态
    isLoading = false;
    wishesReady = false;
    currentName = '';
    wishes = [];
    updateButtonState('default');
});

// 回车键提交
nameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        submitBtn.click();
    }
});

// 首页飘落效果
setInterval(() => {
    if (homePage.style.display !== 'none') {
        createFallingItem();
    }
}, 1500);

// 首页随机烟花
setInterval(() => {
    if (homePage.style.display !== 'none') {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight * 0.4;
        createFirework(x, y);
    }
}, 3000);

// 显示分享弹窗
function showShareModal() {
    shareModal.classList.add('show');
    // 触发一些烟花庆祝
    createFirework(window.innerWidth * 0.3, window.innerHeight * 0.3);
    createFirework(window.innerWidth * 0.7, window.innerHeight * 0.3);
}

// 关闭弹窗
closeModalBtn.addEventListener('click', function() {
    shareModal.classList.remove('show');
});

// 点击弹窗外部关闭
shareModal.addEventListener('click', function(e) {
    if (e.target === shareModal) {
        shareModal.classList.remove('show');
    }
});

// 复制链接
copyBtn.addEventListener('click', function() {
    const url = 'antonia.happyforyou';
    
    // 使用现代 Clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
            copySuccess();
        }).catch(() => {
            fallbackCopy(url);
        });
    } else {
        fallbackCopy(url);
    }
});

// 复制成功反馈
function copySuccess() {
    copyBtn.textContent = '✅ 复制成功！';
    copyBtn.classList.add('copied');
    
    // 触发庆祝烟花
    createFirework(window.innerWidth * 0.5, window.innerHeight * 0.4);
    
    setTimeout(() => {
        copyBtn.textContent = '📋 复制链接';
        copyBtn.classList.remove('copied');
    }, 2000);
}

// 降级复制方法
function fallbackCopy(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
        document.execCommand('copy');
        copySuccess();
    } catch (err) {
        alert('复制失败，请手动复制: ' + text);
    }
    
    document.body.removeChild(textArea);
}
