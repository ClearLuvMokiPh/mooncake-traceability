# 云腿月饼溯源之旅

这是一个使用React构建的云腿月饼溯源网站，展示了云腿月饼的食材、工艺、品质保障和营养信息。

## 项目结构

```
mooncake-traceability/
├── public/                 # 静态文件
│   ├── index.html         # HTML模板
│   ├── manifest.json      # PWA配置
│   └── robots.txt         # 爬虫配置
├── src/                   # 源代码
│   ├── components/        # React组件
│   │   ├── App.js         # 主应用组件
│   │   ├── Navbar.js      # 导航栏组件
│   │   ├── Hero.js        # 英雄区域组件
│   │   ├── Introduction.js # 引言组件
│   │   ├── Origin.js      # 食材密码组件
│   │   ├── Craftsmanship.js # 工艺探秘组件
│   │   ├── Quality.js     # 品质保障组件
│   │   ├── Nutrition.js   # 营养美味组件
│   │   ├── Footer.js      # 页脚组件
│   │   └── BackToTop.js   # 返回顶部组件
│   ├── App.js            # 应用入口组件
│   ├── index.css         # 全局样式
│   └── index.js          # 应用入口文件
├── package.json          # 项目依赖
├── tailwind.config.js    # Tailwind CSS配置
└── postcss.config.js     # PostCSS配置
```

## 安装和运行

1. 安装依赖
   ```bash
   npm install
   ```

2. 启动开发服务器
   ```bash
   npm start
   ```

3. 构建生产版本
   ```bash
   npm run build
   ```

## 技术栈

- React 18
- React Router
- Tailwind CSS
- Font Awesome
- Google Fonts

## 数据库接入

本项目已准备好接入数据库，以下是接入步骤：

1. 安装数据库依赖（以MongoDB为例）
   ```bash
   npm install mongodb
   ```

2. 创建数据库连接文件 `src/db.js`
   ```javascript
   import { MongoClient } from 'mongodb';
   
   const uri = "mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority";
   const client = new MongoClient(uri);
   
   export async function connectToDatabase() {
     try {
       await client.connect();
       console.log("Connected to MongoDB");
       return client.db("mooncake-traceability");
     } catch (error) {
       console.error("Error connecting to MongoDB", error);
       throw error;
     }
   }
   ```

3. 创建API路由（如果使用Express）
   ```javascript
   // server/api/mooncakes.js
   import express from 'express';
   import { connectToDatabase } from '../db.js';
   
   const router = express.Router();
   
   router.get('/mooncakes', async (req, res) => {
     try {
       const db = await connectToDatabase();
       const mooncakes = await db.collection('mooncakes').find({}).toArray();
       res.json(mooncakes);
     } catch (error) {
       res.status(500).json({ message: "Error fetching mooncakes" });
     }
   });
   
   export default router;
   ```

4. 在React组件中使用数据
   ```javascript
   // 示例：在Origin组件中获取数据
   import { useState, useEffect } from 'react';
   
   const Origin = () => {
     const [ingredients, setIngredients] = useState([]);
     
     useEffect(() => {
       fetch('/api/mooncakes/ingredients')
         .then(response => response.json())
         .then(data => setIngredients(data))
         .catch(error => console.error('Error fetching ingredients:', error));
     }, []);
     
     // 使用ingredients数据渲染组件
     // ...
   };
   ```

## 贡献

欢迎提交问题和拉取请求来改进这个项目。

## 许可证

MIT