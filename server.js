const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// API Key 从环境变量读取
const API_KEY = process.env.DEEPSEEK_API_KEY;
const API_URL = 'https://api.deepseek.com/chat/completions';

// 祝福语生成接口
app.post('/api/wishes', async (req, res) => {
    const { name } = req.body;
    
    if (!name) {
        return res.status(400).json({ error: '请提供名字' });
    }
    
    if (!API_KEY) {
        return res.status(500).json({ error: 'API Key 未配置' });
    }
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    { role: 'system', content: 'You are a helpful assistant that generates Chinese New Year wishes.' },
                    { role: 'user', content: `为下面这个名字生成8句针对性的马年新年祝福语。要求：1.每句祝福语之间使用\`$$\`分割；2.不要加序号；3.祝福语中不要包含名字，直接以祝福内容开头；4.祝福语具有马年生肖特点，突出“马年”新年的特色。名字：${name}` }
                ],
                stream: false
            })
        });
        
        if (!response.ok) {
            throw new Error('DeepSeek API 请求失败');
        }
        
        const data = await response.json();
        res.json({ content: data.choices[0].message.content });
        
    } catch (error) {
        console.error('API 调用错误:', error);
        res.status(500).json({ error: '生成祝福语失败，请稍后重试' });
    }
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
});
