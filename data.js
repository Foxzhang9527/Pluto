// 资料库数据。新增条目时复制一个对象，改完推送到 GitHub 即可生效。
// 字段：id（唯一）、title、url、category、description、tags（数组）、createdAt（YYYY-MM-DD）
window.LIBRARY_DATA = [
  {
    id: "getac-support",
    title: "Getac 驱动与软件下载",
    url: "https://support.getac.com/Service/F0020/Index?lang=100125&region=100023",
    category: "工作工具",
    description: "Getac 官方支持页，按机型下载 BIOS、EC、固件、驱动程序与用户手册。",
    tags: ["Getac", "BIOS", "驱动", "固件"],
    createdAt: "2026-12-18"
  },
  {
    id: "mdn",
    title: "MDN Web 文档",
    url: "https://developer.mozilla.org/zh-CN/",
    category: "教程文档",
    description: "前端开发的权威参考手册，HTML / CSS / JavaScript API 查这里。",
    tags: ["前端", "文档", "查询"],
    createdAt: "2026-12-01"
  },
  {
    id: "github-docs",
    title: "GitHub Docs",
    url: "https://docs.github.com/zh",
    category: "教程文档",
    description: "GitHub 官方中文文档，仓库、Actions、Pages 的配置都在这里。",
    tags: ["GitHub", "文档", "部署"],
    createdAt: "2026-12-01"
  },
  {
    id: "github-skills",
    title: "GitHub Skills",
    url: "https://skills.github.com/",
    category: "教程文档",
    description: "动手式练习课程，用真实仓库学会 Actions、Pages、Copilot。",
    tags: ["GitHub", "练习", "入门"],
    createdAt: "2026-11-28"
  },
  {
    id: "vscode",
    title: "Visual Studio Code",
    url: "https://code.visualstudio.com/",
    category: "开发工具",
    description: "主力代码编辑器，内置终端、Git 集成和大量扩展。",
    tags: ["编辑器", "效率"],
    createdAt: "2026-11-26"
  },
  {
    id: "git-cheatsheet",
    title: "Git 常用命令速查",
    url: "https://training.github.com/downloads/zh_CN/github-git-cheat-sheet.pdf",
    category: "开发工具",
    description: "GitHub 官方中文 Git 命令速查表，提交、分支、回退一页看全。",
    tags: ["Git", "速查", "PDF"],
    createdAt: "2026-11-24"
  },
  {
    id: "excalidraw",
    title: "Excalidraw",
    url: "https://excalidraw.com/",
    category: "设计资源",
    description: "手绘风格的在线白板，画架构图和流程图很快。",
    tags: ["画图", "白板", "在线"],
    createdAt: "2026-11-22"
  },
  {
    id: "lucide",
    title: "Lucide 图标库",
    url: "https://lucide.dev/icons/",
    category: "设计资源",
    description: "开源矢量图标集，风格统一，可直接复制 SVG。",
    tags: ["图标", "SVG", "开源"],
    createdAt: "2026-11-20"
  },
  {
    id: "obsidian",
    title: "Obsidian",
    url: "https://obsidian.md/",
    category: "效率工具",
    description: "本地 Markdown 双链笔记，适合做个人知识库。",
    tags: ["笔记", "Markdown", "知识库"],
    createdAt: "2026-11-18"
  },
  {
    id: "huggingface",
    title: "Hugging Face 模型库",
    url: "https://huggingface.co/models",
    category: "AI 模型",
    description: "开源模型与数据集社区，找模型、看卡、下权重。",
    tags: ["AI", "模型", "开源"],
    createdAt: "2026-11-15"
  },
  {
    id: "openai-docs",
    title: "OpenAI API 文档",
    url: "https://platform.openai.com/docs",
    category: "AI 模型",
    description: "官方 API 参考，含 Responses、Chat Completions 等接口说明。",
    tags: ["AI", "API", "文档"],
    createdAt: "2026-11-12"
  }
];
