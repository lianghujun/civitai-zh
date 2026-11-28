// ==UserScript==
// @name         Civitai 界面中文化（静态词表）
// @namespace    civitai-zh
// @version      0.7.1
// @description  只用本地静态词表翻译 Civitai 的界面骨架；支持 .com/.red/.green，翻译提示与标签页标题，不联网
// @author       lianghujun
// @license      MIT
// @match        https://civitai.com/*
// @match        https://www.civitai.com/*
// @match        https://civitai.red/*
// @match        https://civitai.green/*
// @match        https://creator-studio.civitai.com/*
// @icon         https://civitai.com/favicon.ico
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  if (document.getElementById('cvz-host')) return;

  const STORAGE_KEY = 'cvz-static-enabled-v1';
  const SCRIPT_VERSION = '0.7.1';

  /* 静态词表：整段精确匹配（忽略大小写、首尾与多余空白）。只收站点固定界面文案。 */
  const UI_DICT = {
    // 导航、搜索与页脚
    'home': '首页',
    'models': '模型',
    'model': '模型',
    'images': '图片',
    'image': '图片',
    'videos': '视频',
    'video': '视频',
    'articles': '文章',
    'article': '文章',
    'comics': '漫画',
    'hubs': '专区',
    '3d models': '3D 模型',
    '3d model': '3D 模型',
    'posts': '帖子',
    'post': '帖子',
    'more': '更多',
    'create': '创建',
    'upload': '上传',
    'uploads': '上传',
    'train': '训练',
    'training': '训练',
    'generate': '生成',
    'generation': '生成',
    'generations': '生成记录',
    'generator': '生成器',
    'search': '搜索',
    'search civitai': '搜索 Civitai',
    'search models': '搜索模型',
    'search images': '搜索图片',
    'search articles': '搜索文章',
    'search users': '搜索用户',
    'filters': '筛选',
    'filter': '筛选',
    'sort': '排序',
    'sort by': '排序',
    'notifications': '通知',
    'messages': '消息',
    'account': '账户',
    'settings': '设置',
    'profile': '个人资料',
    'dashboard': '仪表盘',
    'community': '社区',
    'challenges': '挑战',
    'events': '活动',
    'leaderboard': '排行榜',
    'creator program': '创作者计划',
    'education': '教程',
    'api': 'API',
    'docs': '文档',
    'documentation': '文档',
    'support': '支持',
    'terms of service': '服务条款',
    'privacy policy': '隐私政策',
    'cookie policy': 'Cookie 政策',
    'content removal': '内容移除',
    'safety': '安全',
    'careers': '招聘',
    'merch': '周边',
    'shop': '商店',
    'blog': '博客',
    'news': '新闻',
    'updates': '更新',
    'release notes': '发行说明',
    'roadmap': '路线图',
    'status': '状态',
    'help': '帮助',
    'help center': '帮助中心',
    'faq': '常见问题',
    'contact us': '联系我们',
    'contact': '联系',
    'about us': '关于我们',
    'sign in': '登录',
    'sign up': '注册',
    'log in': '登录',
    'log out': '退出登录',
    'sign out': '退出登录',
    'register': '注册',
    'get buzz': '获取 Buzz',
    'pro': '专业版',
    'training studio': '训练工坊',
    'on-site training': '站内训练',
    'known issues': '已知问题',
    'advertise': '广告',
    'privacy': '隐私',
    'creators': '创作者',
    'remove intimate images': '移除私密图像',

    // 筛选、排序与模型类型
    'newest': '最新',
    'oldest': '最早',
    'most downloaded': '下载最多',
    'most liked': '点赞最多',
    'most buzzed': 'Buzz 最多',
    'highest rated': '评分最高',
    'most discussed': '讨论最多',
    'most collected': '收藏最多',
    'most popular': '最热门',
    'trending': '热门',
    'trending now': '当前热门',
    'top': '热门',
    'top rated': '评分最高',
    'popular': '热门',
    'featured': '精选',
    'new': '新',
    'free': '免费',
    'paid': '付费',
    'all': '全部',
    'any': '任意',
    'none': '无',
    'all time': '全部时间',
    'past year': '过去一年',
    'past month': '过去一月',
    'past week': '过去一周',
    'past day': '过去一天',
    'this week': '本周',
    'this month': '本月',
    'today': '今天',
    'yesterday': '昨天',
    'type': '类型',
    'base model': '基础模型',
    'model types': '模型类型',
    'checkpoint': '主模型',
    'checkpoints': '主模型',
    'lora': 'LoRA',
    'loras': 'LoRA',
    'lycoris': 'LyCORIS',
    'locon': 'LoCon',
    'dora': 'DoRA',
    'controlnet': 'ControlNet',
    'controlnets': 'ControlNet',
    'upscaler': '放大模型',
    'upscalers': '放大模型',
    'textual inversion': '文本反转',
    'textual inversions': '文本反转',
    'embedding': '嵌入模型',
    'embeddings': '嵌入模型',
    'vae': 'VAE',
    'poses': '姿势',
    'wildcards': '通配符',
    'workflows': '工作流',
    'motion module': '动态模块',
    'other': '其他',
    'rating': '分级',
    'content rating': '内容分级',
    'mature': '成人内容',
    'mature content': '成人内容',
    'hide mature content': '隐藏成人内容',
    'show mature content': '显示成人内容',
    'nsfw': 'NSFW',
    'sfw': 'SFW',
    'include': '包含',
    'exclude': '排除',
    'required': '必需',
    'optional': '可选',
    'clear': '清除',
    'clear all': '清除全部',
    'reset': '重置',
    'apply': '应用',
    'cancel': '取消',

    // 卡片与通用操作
    'downloads': '下载',
    'download': '下载',
    'download all': '全部下载',
    'download image': '下载图片',
    'likes': '点赞',
    'like': '点赞',
    'unlike': '取消点赞',
    'hearts': '红心',
    'heart': '红心',
    'favorites': '收藏',
    'favorite': '收藏',
    'bookmarks': '收藏',
    'bookmark': '收藏',
    'collections': '集合',
    'collection': '集合',
    'my collections': '我的集合',
    'add to collection': '添加到集合',
    'create collection': '新建集合',
    'remove from collection': '从集合移除',
    'follow': '关注',
    'following': '已关注',
    'followers': '粉丝',
    'unfollow': '取消关注',
    'share': '分享',
    'report': '举报',
    'copy': '复制',
    'copied': '已复制',
    'copy link': '复制链接',
    'copy prompt': '复制提示词',
    'link': '链接',
    'open': '打开',
    'view': '查看',
    'view all': '查看全部',
    'view more': '查看更多',
    'see all': '查看全部',
    'see more': '查看更多',
    'show': '显示',
    'hide': '隐藏',
    'show all': '显示全部',
    'show more': '显示更多',
    'show less': '收起',
    'read more': '展开阅读',
    'read less': '收起',
    'load more': '加载更多',
    'loading': '加载中',
    'loading...': '加载中…',
    'no results': '没有结果',
    'no results found': '没有找到结果',
    'no more results': '没有更多结果',
    'end of results': '已经到底了',
    'try again': '重试',
    'retry': '重试',
    'refresh': '刷新',
    'reload': '重新加载',
    'close': '关闭',
    'done': '完成',
    'next': '下一步',
    'previous': '上一步',
    'back': '返回',
    'back to top': '回到顶部',
    'page': '页',
    'comments': '评论',
    'comment': '评论',
    'add a comment': '添加评论',
    'no comments yet': '暂无评论',
    'sign in to comment': '登录后评论',
    'sign in to add a comment': '登录后添加评论',
    'reply': '回复',
    'replies': '回复',
    'show replies': '展开回复',
    'hide replies': '收起回复',
    'load more comments': '加载更多评论',
    'details': '详情',
    'description': '描述',
    'about': '关于',
    'overview': '概览',
    'summary': '摘要',
    'notes': '说明',
    'changelog': '更新日志',
    'version': '版本',
    'versions': '版本',
    'files': '文件',
    'file': '文件',
    'size': '大小',
    'format': '格式',
    'hash': '哈希',
    'sha256': 'SHA256',
    'stats': '统计',
    'statistics': '统计',
    'metadata': '元数据',
    'license': '许可',
    'permissions': '权限',
    'commercial use': '商业使用',

    // 模型页固定栏目
    'trigger words': '触发词',
    'trained words': '训练词',
    'activation words': '激活词',
    'about this model': '关于此模型',
    'about this version': '关于此版本',
    'suggested resources': '推荐资源',
    'resources': '资源',
    'related models': '相关模型',
    'related images': '相关图片',
    'reviews': '评测',
    'review': '评测',
    'write a review': '写评测',
    'rate this model': '给此模型评分',
    'no reviews yet': '暂无评测',
    'be the first to review': '成为第一个评测的人',
    'early access': '抢先体验',
    'early access ends': '抢先体验结束',
    'supporters': '支持者',
    'supporter': '支持者',
    'support this model': '支持此模型',
    'become a supporter': '成为支持者',
    'published': '已发布',
    'publish': '发布',
    'unpublished': '未发布',
    'created': '已创建',
    'updated': '已更新',
    'uploaded': '已上传',
    'creator': '创作者',
    'user': '用户',
    'users': '用户',
    'tags': '标签',
    'tag': '标签',
    'discussion': '讨论',
    'model details': '模型详情',
    'recommended resources': '推荐资源',
    'you may also like': '你可能还喜欢',
    'more like this': '更多类似内容',
    'featured images': '精选图片',
    'featured models': '精选模型',
    'featured articles': '精选文章',
    'top videos this week': '本周热门视频',
    'top images this week': '本周热门图片',
    'top models this week': '本周热门模型',
    'new & upcoming creators': '新晋创作者',
    'new & upcoming model creators': '新晋模型创作者',
    'top creators': '顶级创作者',
    'new releases': '最新发布',
    'recently added': '最近添加',
    'recently updated': '最近更新',
    'send to generator': '发送到生成器',
    'use in generator': '在生成器中使用',
    'generate image': '生成图片',

    // 生成器固定字段
    'prompt': '提示词',
    'negative prompt': '反向提示词',
    'steps': '步数',
    'sampler': '采样器',
    'cfg scale': 'CFG 强度',
    'seed': '种子',
    'width': '宽度',
    'height': '高度',
    'batch size': '批量大小',
    'batch count': '批次数量',
    'denoising strength': '去噪强度',
    'hires fix': '高清修复',
    'clip skip': 'CLIP 跳过层',
    'queue': '队列',
    'job': '任务',
    'jobs': '任务',
    'history': '历史',
    'resources used': '使用的资源',
    'model used': '使用的模型',
    'select model': '选择模型',
    'select a model': '选择模型',
    'choose a model': '选择模型',
    'add lora': '添加 LoRA',
    'add controlnet': '添加 ControlNet',
    'advanced': '高级',
    'basic': '基础',
    'options': '选项',
    'random': '随机',

    // 账户与 Buzz
    'email': '邮箱',
    'password': '密码',
    'confirm password': '确认密码',
    'forgot password': '忘记密码',
    'remember me': '记住我',
    'username': '用户名',
    'continue': '继续',
    'submit': '提交',
    'save': '保存',
    'save changes': '保存更改',
    'my profile': '我的主页',
    'my models': '我的模型',
    'my images': '我的图片',
    'my articles': '我的文章',
    'account settings': '账户设置',
    'inbox': '收件箱',
    'unread': '未读',
    'mark all as read': '全部标为已读',
    'buzz balance': 'Buzz 余额',
    'daily buzz': '每日 Buzz',
    'buy buzz': '购买 Buzz',
    'transfer buzz': '转赠 Buzz',
    'tip': '打赏',
    'tips': '打赏',
    'reward': '奖励',
    'rewards': '奖励',
    'subscription': '订阅',
    'subscriptions': '订阅',
    'subscribe': '订阅',
    'unsubscribe': '取消订阅',
    'cancel subscription': '取消订阅',
    'billing': '账单',
    'payment': '支付',
    'payment methods': '支付方式',
    'invoice': '发票',
    'invoices': '发票',
    'transactions': '交易记录',
    'donate': '捐赠',
    'premium': '高级版',

    // 通用状态与对话框
    'yes': '是',
    'no': '否',
    'ok': '确定',
    'okay': '确定',
    'got it': '知道了',
    'enable': '启用',
    'disable': '禁用',
    'enabled': '已启用',
    'disabled': '已禁用',
    'on': '开',
    'off': '关',
    'public': '公开',
    'private': '私有',
    'draft': '草稿',
    'pending': '待处理',
    'approved': '已通过',
    'rejected': '已拒绝',
    'verified': '已认证',
    'official': '官方',
    'partner': '合作伙伴',
    'sponsored': '赞助',
    'recommended': '推荐',
    'related': '相关',
    'similar': '相似',
    'active': '活跃',
    'inactive': '不活跃',
    'joined': '已加入',
    'join': '加入',
    'owner': '所有者',
    'moderator': '版主',
    'member': '成员',
    'members': '成员',
    'online': '在线',
    'offline': '离线',
    'block': '屏蔽',
    'mute': '静音',
    'delete': '删除',
    'edit': '编辑',
    'remove': '移除',
    'add': '添加',
    'confirm': '确认',
    'change': '更改',

    // 顶部创建菜单与个人菜单
    "post images": "发布图片",
    "post videos": "发布视频",
    "upload a model": "上传模型",
    "generate 3d model": "生成 3D 模型",
    "train a lora": "训练 LoRA",
    "write an article": "写文章",
    "create a comic": "创建漫画",
    "create a bounty": "创建悬赏",
    "create a challenge": "创建挑战",
    "storylines": "故事线",
    "services": "服务",
    "browse services": "浏览服务",
    "service requests": "服务请求",
    "your profile": "你的主页",
    "your stuff": "你的内容",
    "creator tools": "创作者工具",
    "rewards and play": "奖励与娱乐",
    "get help": "获取帮助",
    "pinned": "已置顶",
    "inventory": "库存",
    "liked models": "喜欢的模型",
    "bookmarked articles": "收藏的文章",
    "bounties": "悬赏",
    "buzz dashboard": "Buzz 面板",
    "creator studio": "创作者工作室",
    "creator journey": "创作者历程",
    "vault": "保险库",
    "referrals": "推荐",
    "apps": "应用",
    "auctions": "拍卖",
    "knights of new": "新骑士团",
    "knights of new order": "新骑士团",
    "download link app": "下载 Link 应用",
    "creators you follow": "你关注的创作者",
    "download history": "下载历史",
    "getting started": "新手指南",
    "sign in/sign up": "登录/注册",
    "prizes": "奖品",
    "my shop": "我的商店",
    "placements": "展示位",
    "report a bug": "报告问题",
    "assistant": "助手",
    "support portal": "支持门户",

    // 设置页导航与概览
    "content": "内容",
    "billing & access": "账单与权限",
    "profile & account": "个人资料与账户",
    "preferences": "偏好设置",
    "content & browsing": "内容与浏览",
    "membership & billing": "会员与账单",
    "usage limits": "使用限额",
    "security & apps": "安全与应用",
    "find a setting": "搜索设置",
    "customize profile": "自定义个人资料",
    "customize navigation": "自定义导航",
    "make this nav yours": "自定义你的导航",
    "reorder these tabs, move the ones you rarely use into more, hide what you never touch, or drop the labels for an icon-only bar.": "重新排列这些标签页，把少用的移入“更多”，隐藏从不使用的，或去掉文字只留图标。",
    "jump to": "快速前往",
    "membership": "会员",
    "standing": "信誉状态",
    "good": "良好",
    "account info": "账户信息",
    "account email": "账户邮箱",
    "account standing": "账户信誉",
    "change email": "更改邮箱",
    "email notifications, on-site, comments": "邮件通知、站内通知、评论",
    "mature, nsfw, browsing level": "成人内容、NSFW、浏览等级",
    "subscription, membership, payment methods": "订阅、会员、支付方式",
    "sign in, connected accounts, api keys": "登录、关联账户、API 密钥",

    // 账户、登录与安全
    "sign-in methods": "登录方式",
    "sign in with any account you connect.": "使用任一已连接账户登录。",
    "connect": "连接",
    "api keys": "API 密钥",
    "add api key": "添加 API 密钥",
    "programmatic access to your account. treat them like passwords.": "以程序方式访问你的账户，请像对待密码一样保管。",
    "start by creating your first api key to connect your apps.": "先创建你的第一个 API 密钥，用于连接应用。",
    "there are no api keys in your account": "你的账户中还没有 API 密钥",
    "oauth applications": "OAuth 应用",
    "register app": "注册应用",
    "no oauth applications registered yet": "尚未注册 OAuth 应用",
    "register your first oauth application to enable third-party integrations.": "注册你的第一个 OAuth 应用以启用第三方集成。",
    "let third-party apps call the api on a user's behalf.": "允许第三方应用代表用户调用 API。",
    "refresh my session": "刷新我的会话",
    "reloads your account data. safe to run any time.": "重新加载账户数据，随时可安全执行。",
    "delete account": "删除账户",
    "you choose what happens to your models and images. this cannot be undone.": "你可以决定模型与图片的处理方式，此操作不可撤销。",
    "strikes": "违规记录",
    "no active strikes.": "无违规记录。",
    "good standing": "信誉良好",
    "shown on your public profile.": "显示在你的公开个人主页。",
    "social links": "社交链接",
    "sponsorship links": "赞助链接",
    "add link": "添加链接",
    "no social links yet.": "暂无社交链接。",
    "no sponsorship links yet.": "暂无赞助链接。",

    // 偏好与媒体播放
    "file preferences": "文件偏好",
    "preferred model format": "首选模型格式",
    "preferred precision": "首选精度",
    "defaults for the download button.": "下载按钮的默认设置。",
    "use the platform default": "使用平台默认",
    "fp16 halves the size of most checkpoints.": "fp16 可将大多数主模型的大小减半。",
    "media playback": "媒体播放",
    "autoplay gifs": "自动播放 GIF",
    "native video controls": "原生视频控件",
    "use your browser's built-in video player controls (with a seek bar) for all videos.": "所有视频使用浏览器内置播放控件（带进度条）。",
    "fit post images to screen": "让帖子图片适应屏幕",
    "shows each image in a post whole, sized to fit your screen, instead of at full width.": "帖子中的每张图片完整显示并适配屏幕，而不是占满宽度。",
    "swipe between images on gallery cards": "在图库卡片上滑动切换图片",
    "swipe through a post's images instead of using the arrows.": "通过滑动浏览帖子图片，而不使用箭头。",
    "larger images in generator": "生成器中的大图模式",
    "images displayed in the generator will be larger on small screens": "小屏幕上生成器中的图片会更大",
    "personality": "个性",
    "newsletter": "邮件订阅",
    "product news by email. separate from the categories below.": "通过邮件发送产品新闻，与下方分类独立。",
    "weekly email of notifications you missed": "每周汇总你错过的通知",
    "once a week, the notifications you haven't seen. sent only when there are some.": "每周一次发送你尚未查看的通知，仅在存在未读时发送。",
    "system": "系统",
    "this device": "此设备",
    "advanced mode": "高级模式",

    // 通知与设备
    "on-site notifications": "站内通知",
    "push on this device": "在此设备上推送",
    "devices receiving push": "接收推送的设备",
    "the bell in the header. off silences every category below.": "页头铃铛。关闭后，下方所有类别都会静音。",
    "off stops all push notifications to this browser. other devices are unaffected.": "关闭后，此浏览器将不再接收任何推送，其他设备不受影响。",
    "comments & social": "评论与社交",
    "chats": "聊天",
    "app review emails": "应用审核邮件",
    "moderation": "审核",
    "gifts": "赠礼",
    "bounty": "悬赏",
    "referral": "推荐",

    // 内容与浏览、贴纸、Hat Turf
    "any rating": "任意分级",
    "hide anime": "隐藏动漫",
    "hide furry": "隐藏兽人",
    "hide gore": "隐藏血腥",
    "hide political": "隐藏政治",
    "hidden models": "隐藏的模型",
    "hidden tags": "隐藏的标签",
    "hidden users": "隐藏的用户",
    "unhide all": "全部取消隐藏",
    "content with these tags is hidden from you.": "带有这些标签的内容已对你隐藏。",
    "hidden models are left out of search, feeds and model pages.": "隐藏的模型不会出现在搜索、信息流和模型页中。",
    "their models, images and comments are hidden from you.": "他们的模型、图片与评论已对你隐藏。",
    "you haven't hidden any models. use \"hide this model\" from a model's menu to add one.": "你还没有隐藏任何模型。可在模型菜单中选择“隐藏此模型”来添加。",
    "at or below my image's rating": "等于或低于我图片的分级",
    "let creators feature my images in their model showcases": "允许创作者在模型展示中使用我的图片",
    "a creator can feature an image you made with their model. you are credited and notified, and you can remove it from any showcase at any time.": "创作者可以在其模型展示中展示你用该模型创作的图片。你会获得署名与通知，并可随时从任何展示中移除。",
    "model showcases": "模型展示",
    "creator showcase": "创作者展示",
    "hide me from the creator showcase": "在创作者展示中隐藏我",
    "take part in hat turf": "参与 Hat Turf",
    "hat turf on my images": "在我的图片上启用 Hat Turf",
    "let people play hat turf on my images": "允许他人在我的图片上玩 Hat Turf",
    "show hats": "显示帽子",
    "allow stickers on": "允许贴纸出现在",
    "animate stickers placed on images": "让图片上的贴纸动起来",
    "stickers on your images": "你图片上的贴纸",
    "stickers you've placed": "你放置的贴纸",
    "sticker auto-tracks per day": "每天贴纸自动追踪次数",
    "largest sticker allowed": "允许的最大贴纸",
    "browse and manage your stickers in the stickerbook.": "在贴纸册中浏览和管理你的贴纸。",
    "your sticker inventory": "你的贴纸库存",
    "no stickers": "无贴纸",
    "review pending stickers": "查看待处理的贴纸",
    "stickers": "贴纸",
    "place your team's hats on images and see everyone's. hats you placed keep counting if you turn this off.": "把你的队伍帽子放到图片上并查看所有人的帽子。关闭后，你已放置的帽子仍会继续计分。",
    "off hides team hats on your images and they stop counting. they're back if you turn it on.": "关闭后，你图片上的队伍帽子会隐藏并停止计分；重新开启即恢复。",
    "hide me from 'who reacted' and 'who collected' lists": "在“谁反应了”和“谁收藏了”列表中隐藏我",
    "show my older image reactions in 'who reacted' lists": "在“谁反应了”列表中显示我更早的图片反应",
    "creators and other users will not see your name when you react to or publicly collect their content. your reactions still count, and you still see your own.": "当你对他人内容作出反应或公开收藏时，创作者和其他用户不会看到你的名字。你的反应仍会计数，你仍能看到自己的记录。",
    "image reactions you made before september 23, 2026, when creators could first see who reacted, stay out of those lists unless you turn this on.": "在 2026 年 9 月 23 日（创作者首次可看到谁作出反应）之前所做的图片反应不会出现在这些列表中，除非你开启此选项。",

    // 创作者计划、会员、收益与用量
    "creator program members only": "仅限创作者计划成员",
    "join the creator program": "加入创作者计划",
    "join the early-adopter program": "加入早期体验计划",
    "a monthly buzz allowance": "每月 Buzz 额度",
    "ad-free browsing": "无广告浏览",
    "exclusive discord channels and early access": "专属 Discord 频道与抢先体验",
    "earn real cash from your creations": "用你的作品赚取现金",
    "gain more control over how your models are presented, plus the rest of the creator program:": "更好地控制模型的展示方式，并获得创作者计划的其余权益：",
    "members get 15 to 60": "会员可获得 15–60",
    "members get 2x": "会员获得 2 倍",
    "features": "功能",
    "features before they roll out. they may be rough or change without notice.": "提前体验尚未正式上线的功能。它们可能不够完善，或随时变化。",
    "compare plans": "比较套餐",
    "see membership plans": "查看会员套餐",
    "no active membership": "无有效会员",
    "you're on the free plan. a membership adds:": "你当前使用免费套餐。会员额外提供：",
    "metric visibility": "数据可见性",
    "hide your model metrics and donation goals": "隐藏你的模型数据与捐赠目标",
    "others won't see buzz earned on your models, unless a model or version overrides it.": "他人不会看到你模型赚取的 Buzz，除非模型或版本单独覆盖。",
    "others won't see your download counts, unless a model or version overrides it.": "他人不会看到你的下载数，除非模型或版本单独覆盖。",
    "others won't see your generation counts, unless a model or version overrides it.": "他人不会看到你的生成数，除非模型或版本单独覆盖。",
    "others won't see the progress or amount. the goal still works.": "他人不会看到进度或金额，目标仍然有效。",
    "hide my donation goals from public view": "从公开页面隐藏我的捐赠目标",
    "hide blue buzz in the header": "在页头隐藏蓝色 Buzz",
    "leaves it out of the header balance. you can still spend it.": "从页头余额中隐藏，但仍可消费。",
    "hide tipped / earned buzz": "隐藏打赏/赚取的 Buzz",
    "leaves you out of mythic, the hall of fame and new supernovas. your badges still show on your profile.": "不参与 Mythic、名人堂与新星榜单；徽章仍会显示在你的个人主页。",
    "how creator score works": "创作者分数如何计算",
    "your creator score measures how much the community values what you share. it grows when people use, react to, and follow your work.": "创作者分数衡量社区对你分享内容的认可程度，会随着他人使用、反应和关注你的作品而增长。",
    "your score updates once a day, so today's activity shows up tomorrow.": "分数每天更新一次，因此今天的活动会在明天体现。",
    "score not yet available": "分数尚未可用",
    "see your journey": "查看你的历程",
    "creator profile": "创作者资料",
    "remix galleries on your images": "在你图片上显示混剪图库",
    "no remix gallery": "无混剪图库",
    "payouts": "收款",
    "delivery": "发送方式",
    "withdraw your earnings to your bank": "将收入提现到银行",
    "where your earnings and withdrawals land.": "你的收入与提现去向。",
    "set up payouts once you join the creator program:": "加入创作者计划后即可设置收款：",
    "gift claims of your links per month": "每月可领取你链接赠礼的次数",
    "price per placement": "每次展示价格",
    "placers pay 100 buzz": "放置者支付 100 Buzz",
    "price per submission": "每次投稿价格",
    "submitters pay 100 buzz": "投稿者支付 100 Buzz",
    "what people may submit": "可提交的内容",
    "submitted to you": "提交给你",
    "you've submitted": "你已提交",
    "what you can do per day or hour on your plan, how much you've used, and when it frees up. times are in your time zone.": "说明你的套餐每天或每小时可用的额度、已用量以及恢复时间（按你的时区）。",
    "posting": "发布",
    "comments per day": "每天评论数",
    "comments per hour": "每小时评论数",
    "posts per day": "每天发帖数",
    "posts per hour": "每小时发帖数",
    "posting and comment limits rise with creator score, and posting also with membership.": "发帖与评论限额会随创作者分数提升，发帖限额还会随会员等级提升。",
    "utc day": "UTC 日",
    "utc month": "UTC 月",
    "midnight utc": "UTC 午夜",
    "start of the month, utc": "每月初（UTC）",
    "free allowance": "免费额度",
    "rolling": "滚动",

    // 其他固定说明
    "civbot assistant": "CivBot 助手",
    "a helpful chat assistant that can answer questions about stable diffusion, civitai, and more! we're still training it, so please report any issues you find!": "一个能回答 Stable Diffusion、Civitai 等问题的聊天助手！它仍在训练中，发现问题请反馈！",
    "ai resource identifier": "AI 资源标识符",
    "show the civitai air on resources for easy use within the civitai services api or civitai comfy nodes.": "在资源上显示 Civitai AIR，便于在 Civitai Services API 或 Civitai Comfy Nodes 中使用。",
    "accept all": "全部接受",
    "off keeps them still; they stay visible either way.": "关闭则保持静止，两种状态下都可见。",

    // 生成器补充
    "create image": "创建图片",
    "generate an ai image from text": "用文字生成 AI 图像",
    "ecosystem": "生态",
    "swap": "切换",
    "base": "基础版",
    "loaded": "已加载",
    "additional resources": "附加资源",
    "no resources selected": "未选择资源",
    "aspect ratio": "宽高比",
    "standard": "标准",
    "your prompt goes here...": "在此输入提示词…",
    "steer generation using a reference image. add up to four control signals.": "用参考图引导生成，最多可添加四个控制信号。",
    "image generation terms": "图像生成条款",
    "i confirm, start generating": "我确认，开始生成",
    "i agree to these terms": "我同意这些条款",
    "by using the image generator you confirm that you have read and agree to our": "使用图像生成器即表示你确认已阅读并同意我们的",
    "presented during onboarding. failure to abide by": "（该条款在引导流程中展示）。若不遵守",
    "our content policies": "我们的内容政策",
    "will result in the loss of your access to the image generator. illegal or exploitative content will be removed and reported.": "将导致你失去图像生成器的访问权限。违法或剥削性内容会被移除并举报。",
    "available to subscribers.": "仅订阅者可用。",

    // 标签分类
    "character": "角色",
    "style": "风格",
    "concept": "概念",
    "clothing": "服装",
    "background": "背景",
    "tool": "工具",
    "assets": "资产",
    "vehicle": "载具",
    "buildings": "建筑",
    "objects": "物品",
    "action": "动作",
    "animal": "动物",

    // 设置页剩余固定说明
    "allow unrestricted mixing of additional resources and base models.": "允许不受限制地混用附加资源与基础模型。",
    "helping moderation: reports filed that moderators act on": "帮助审核：管理员处理的举报。",
    "hide download count": "隐藏下载数",
    "hide generation count": "隐藏生成数",
    "milestone": "里程碑",
    "review each one": "逐一查看",
    "selected topics appear less often while browsing.": "浏览时，已选主题会减少出现。",
    "send and receive dms from users across the site.": "在全站与用户收发私信。",
    "the default for all your models. creator program members only; reverts if your membership lapses.": "所有模型的默认设置，仅限创作者计划成员；会员失效后会恢复原状。",
    "the on-site notice is always sent. these turn its email on or off.": "站内通知始终发送；这里控制其邮件通知。",
    "topics": "主题",
    "update": "更新",
    "you haven't hidden any models. use \"hide this model\" from a model's menu to add one.": "你还没有隐藏任何模型。可在模型菜单中选择“隐藏此模型”来添加。",
    "1 per image": "每张图片 1 个",
    "25% of the size of the image": "图片尺寸的 25%",
    "for scripts: get /api/v1/me/limits returns this as json. a limit error is http 429; a single call refused by a limit that frees up also gets a retry-after header.": "脚本说明：GET /api/v1/me/limits 以 JSON 返回此信息。触发限额时返回 HTTP 429；因限额暂时被拒的单次调用还会带 Retry-After 响应头。"
  };

  Object.assign(UI_DICT, {
    // 通知与设置补充
    "push": "推送",
    "custom": "自定义",
    "milestones": "里程碑",
    "application review": "应用审核",
    "search crucibles": "搜索 Crucible",
    "this category is off, so none of these are sent.": "此类别已关闭，因此其中的通知不会发送。",
    "all non-essential notifications are turned off": "所有非必要通知均已关闭",
    "the hats placed on images, everyone's and yours. off hides them on this device; the standings and the hat button stay, and placing a hat shows them again while you place.": "显示图片上的帽子（包括你和所有人的）。关闭后仅在当前设备隐藏；排行榜和帽子按钮仍保留，放置帽子时会再次显示。",
    "of the size of the image": "的图片尺寸",
    "you'll accept": "可接受数量",
    "stickers you'll accept": "可接受的贴纸数",
    "submissions you'll accept": "可接受的投稿数",
    "free stickers you'll accept": "可接受的免费贴纸数",
    "free sticker you'll accept": "可接受的免费贴纸数",
    "free submissions you'll accept": "可接受的免费投稿数",
    "free submission you'll accept": "可接受的免费投稿数",
    "submission": "投稿",
    "submissions": "投稿",

    // 常见标签（图片页筛选栏；仅覆盖词表内常见值）
    "anime": "动漫",
    "beach": "海滩",
    "cartoon": "卡通",
    "cat": "猫",
    "comic": "漫画",
    "cosplay": "角色扮演",
    "cyberpunk": "赛博朋克",
    "dog": "狗",
    "dragon": "龙",
    "elf": "精灵",
    "fantasy": "奇幻",
    "furry": "兽人",
    "maid": "女仆",
    "manga": "日漫",
    "mecha": "机甲",
    "monster": "怪物",
    "portrait": "人像",
    "realistic": "写实",
    "robot": "机器人",
    "selfie": "自拍",
    "steampunk": "蒸汽朋克",

    // 创作者分数说明
    "your creator score measures how much the community values what you share. it grows when": "你的创作者分数衡量社区对你分享内容的认可程度，它会随着",
    "people use, react to, and follow your work": "人们使用、反应并关注你的作品而增长。",
    "downloads, generations, and positive reviews of models": "模型的下载、生成与正面评测",
    "reactions and comments on images": "图片的反应与评论",
    "views, reactions, and comments on articles": "文章的浏览、反应与评论",
    "follower count": "粉丝数",
    "reports filed that moderators act on": "管理员处理的举报",
    "helping moderation": "帮助审核",
    "staff awarded": "官方奖励",
    "points awarded by the civitai team": "Civitai 团队奖励的分数",
    "images removed for breaking our rules take points away for six months, some less than others depending on the reason.": "因违反规则被移除的图片会在六个月内扣除分数，扣分幅度因原因而异。",
    "models a moderator takes down stop counting, and if people unfollow you or remove a reaction, those points go too.": "被管理员下架的模型将停止计分；如果有人取消关注你或撤销反应，相应分数也会扣除。",
    "see how creator score works": "查看创作者分数如何计算",

    // Crucible 功能页
    "crucible discovery": "Crucible 发现",
    "create crucible": "创建 Crucible",
    "create a crucible": "创建 Crucible",
    "start judging": "开始评审",
    "discover crucibles": "发现 Crucible",
    "welcome to the crucible": "欢迎来到 Crucible",
    "a new way to play and earn buzz on civitai: head-to-head competitions where the community, not an ai, picks the winner.": "在 Civitai 上边玩边赚 Buzz 的新方式：一对一竞赛，由社区而不是 AI 决定胜负。",
    "enter": "参赛",
    "judge": "评审",
    "win": "获胜",
    "submit your best image or video to a crucible whose theme it fits. every entry fee grows the prize pool.": "把最符合主题的图片或视频提交到 Crucible。每笔参赛费都会增加奖池。",
    "pick the better of two entries, head to head. every vote moves the rankings, and every judge's vote counts the same.": "在两份作品之间一对一选出更好的一份。每一票都会影响排名，每位评审的票权重相同。",
    "when the timer runs out, the top-ranked entries split the prize pool in buzz.": "计时结束时，排名靠前的作品将平分 Buzz 奖池。"
  });

  Object.assign(UI_DICT, {
    // 通知事件名（系统与应用）
    "new civitai features": "Civitai 新功能",
    "terms of service violation": "违反服务条款",
    "system announcement": "系统公告",
    "event reminders": "活动提醒",
    "heads up!": "请注意！",
    "app approved": "应用已批准",
    "app not approved": "应用未获批准",
    "app listing approved": "应用上架已批准",
    "app listing not approved": "应用上架未获批准",
    "app listing needs re-review": "应用上架需重新审核",
    "app listing hidden": "应用上架已隐藏",
    "app listing removed": "应用上架已移除",
    "app builder access approved": "应用构建权限已批准",
    "app builder access declined": "应用构建权限被拒绝",
    "app buzz refunded": "应用 Buzz 已退还",
    "app collaborator accepted": "应用协作者已接受邀请",
    "app collaborator invitation": "应用协作者邀请",
    "app collaborator removed": "应用协作者已移除",
    "app ownership transfer accepted": "应用所有权转移已接受",
    "app ownership transfer offered": "应用所有权转移邀约",
    "update to your app from civitai staff": "Civitai 员工对你的应用进行了更新",
    "civitai staff submitted an update to your app for review": "Civitai 员工提交了你的应用更新以供审核",
    "a staff platform update to your app was approved": "你对应用的平台更新已获批准",
    "a staff platform update to your app was not approved": "你对应用的平台更新未获批准",
    "developer replied to your app review": "开发者回复了你的应用评论",
    "reply from civitai app review": "Civitai 应用审核回复",
    "new private feedback on your apps": "你的应用有新的私密反馈",
    "new comments on your app listings": "你的应用上架有新评论",
    "a developer resolved or closed your app feedback": "开发者已解决或关闭你的应用反馈",
    "a remix submission could not be delivered": "一个混剪投稿无法交付",
    "your remix submission was answered": "你的混剪投稿已收到回复",
    "your submission was accepted": "你的提交已被接受",
    "your submission wasn't accepted": "你的提交未被接受",
    "welcome to civitai": "欢迎来到 Civitai",
    "early access complete": "抢先体验已完成",
    "service taken down": "服务已被下架",
    "beggars board entry declined": "乞讨榜参赛被拒绝",
    "beggars board entry expired": "乞讨榜参赛已过期",

    // 关注、评论与里程碑
    "new follower": "新粉丝",
    "new @mentions": "新的 @提及",
    "new comment replies": "新评论回复",
    "new comment responses (models)": "模型的新评论回复",
    "new comments on your 3d models": "你的 3D 模型有新评论",
    "new comments on your articles": "你的文章有新评论",
    "new comments on your bounty entries": "你的悬赏投稿有新评论",
    "new comments on your bounty": "你的悬赏有新评论",
    "new comments on your challenges": "你的挑战有新评论",
    "new comments on your crucibles": "你的 Crucible 有新评论",
    "new comments on your images": "你的图片有新评论",
    "new comments on your models": "你的模型有新评论",
    "new comments on your posts": "你的帖子有新评论",
    "new comments on your storylines": "你的故事线有新评论",
    "new nested comments on your 3d models": "你的 3D 模型有新嵌套评论",
    "new replies to comment threads you are in": "你参与的评论串有新回复",
    "new responses to comments and reviews on your models": "你的模型评论或评测有新回复",
    "new responses to your comments on 3d models": "你对 3D 模型的评论有新回复",
    "new review responses": "新评测回复",
    "new reviews": "新评测",
    "new comic comment": "新漫画评论",
    "comment reaction milestones": "评论反应里程碑",
    "article featured": "文章被精选",
    "article like milestones": "文章点赞里程碑",
    "article rating dispute approved": "文章评分争议已批准",
    "article rating dispute declined": "文章评分争议被拒绝",
    "article reaction milestones": "文章反应里程碑",
    "article unpublished": "文章已取消发布",
    "article view milestones": "文章浏览里程碑",
    "image featured": "图片被精选",
    "image reaction milestones": "图片反应里程碑",
    "model download milestones": "模型下载里程碑",
    "model featured": "模型被精选",
    "model hash fix": "模型哈希已修复",
    "model like milestones": "模型点赞里程碑",
    "model marked as minor": "模型被标记为未成年人相关",
    "model republish declined": "模型重新发布被拒绝",
    "model restricted by automated review": "模型被自动审核限制",
    "model unpublished": "模型已取消发布",
    "model version failed to publish.": "模型版本发布失败。",
    "model version unpublished": "模型版本已取消发布",
    "new versions of models you follow": "你关注的模型有新版本",
    "new models from followed users": "你关注的用户发布了新模型",
    "new articles from followed users": "你关注的用户发布了新文章",
    "new challenges from followed users": "你关注的用户发起了新挑战",
    "post featured": "帖子被精选",
    "your post was pinned to a model gallery": "你的帖子被置顶到模型图库",
    "your image was featured in a model showcase": "你的图片已在模型展示中展出",
    "avatar blocked": "头像被屏蔽",
    "rating dispute approved": "评分争议已批准",
    "rating dispute declined": "评分争议被拒绝",

    // 故事线、合集与悬赏
    "new chapters in storylines you follow": "你关注的故事线有新章节",
    "new comic chapter": "新漫画章节",
    "storyline title moderated": "故事线标题已被审核",
    "someone started a story from your image": "有人用你的图片开启了故事",
    "someone wants to continue your storyline": "有人想续写你的故事线",
    "you were invited to collaborate on a storyline": "你被邀请协作故事线",
    "your storyline continuation was added": "你的故事线续写已添加",
    "your storyline continuation was declined": "你的故事线续写被拒绝",
    "your storyline rating was raised to fit its first chapter": "你的故事线分级已调整至首章要求",
    "new entry submitted to your collection": "你的合集收到新投稿",
    "new items added to a collection you follow": "你关注的合集有新内容",
    "you were invited to collaborate on a collection": "你被邀请协作合集",
    "bounty awarded to you": "你获得了悬赏奖励",
    "bounty entry reaction milestones": "悬赏投稿反应里程碑",
    "bounty hidden by automated review": "悬赏被自动审核隐藏",
    "bounty you are involved in is ending": "你参与的悬赏即将结束",
    "new entry on bounty you are involved in": "你参与的悬赏有新投稿",
    "supporter joined bounty": "支持者加入了悬赏",

    // Crucible 事件
    "new entry on your crucible": "你的 Crucible 有新参赛作品",
    "crucible cancelled": "Crucible 已取消",
    "crucible ended": "Crucible 已结束",
    "crucible entry removed": "Crucible 参赛被移除",
    "crucible prize won": "赢得 Crucible 奖励",
    "crucible removed by moderators": "Crucible 已被管理员移除",
    "crucible removed": "Crucible 已移除",
    "crucible you follow is starting": "你关注的 Crucible 即将开始",
    "crucible you follow or entered is ending soon": "你关注或参加的 Crucible 即将结束",
    "results for a crucible you follow": "你关注的 Crucible 已有结果",
    "new images to judge": "有新的图片待评审",

    // 挑战
    "challenge cancelled": "挑战已取消",
    "challenge participation": "挑战参与",
    "challenge rejection": "挑战被拒绝",
    "challenge winner": "挑战获胜",
    "challenge you are tracking is ending": "你关注的挑战即将结束",
    "challenge you follow is starting": "你关注的挑战已开始",
    "results for a challenge you are tracking": "你关注的挑战已有结果",

    // 拍卖、支付与推荐
    "canceled bid": "出价已取消",
    "failed recurring bid": "定期出价失败",
    "losing auction": "拍卖失利",
    "won auction": "拍卖成功",
    "partially paid": "部分已支付",
    "payments enabled": "支付已启用",
    "funds settled": "款项已结算",
    "crypto deposit confirmed": "加密货币充值已确认",
    "banking phase ending": "银行处理阶段即将结束",
    "extraction phase ending": "提取阶段即将结束",
    "extraction phase started": "提取阶段已开始",
    "tip received": "收到打赏",
    "redeemable code ready": "可兑换代码已就绪",
    "referral milestone reached": "达到推荐里程碑",
    "referral reward settled": "推荐奖励已结算",
    "referral tokens expiring soon": "推荐代币即将过期",
    "welcome bonus from referral": "推荐欢迎奖励",
    "membership gift canceled": "会员赠礼已取消",
    "membership gift received": "收到会员赠礼",
    "membership gift sent": "会员赠礼已送出",
    "gift links reached the monthly limit": "赠礼链接已达每月上限",

    // 创作者计划与商店
    "creator milestone reached": "达到创作者里程碑",
    "creator score tier reached": "达到创作者分数等级",
    "new legend (staff)": "新传奇（官方）",
    "new mythic (staff)": "新神话（官方）",
    "creators program - cash-out on hold": "创作者计划：提现暂缓",
    "creators program - money reverted": "创作者计划：款项已退回",
    "creators program - money transferred": "创作者计划：款项已转出",
    "creators program - withdrawal approved": "创作者计划：提现已批准",
    "creators program - withdrawal rejected": "创作者计划：提现被拒绝",
    "creators program - withdrawal updated": "创作者计划：提现已更新",
    "creators program rejected (stripe)": "创作者计划被拒绝（Stripe）",
    "creators program rejected (tipalti)": "创作者计划被拒绝（Tipalti）",
    "creators program enabled": "创作者计划已开通",
    "creator shop: an item you resell was withdrawn": "Creator Shop：你转售的商品已被撤回",
    "creator shop: changes requested": "Creator Shop：需要修改",
    "creator shop: cosmetic approved": "Creator Shop：装扮已批准",
    "creator shop: cosmetic rejected": "Creator Shop：装扮被拒绝",
    "creator shop: cosmetic removed": "Creator Shop：装扮已移除",
    "creator shop: cosmetic unpublished": "Creator Shop：装扮已下架",
    "shop: a cosmetic you bought was removed": "商店：你购买的装扮已被移除",
    "shop: a cosmetic you bought was withdrawn": "商店：你购买的装扮已被撤回",
    "shop: a cosmetic you were given was removed": "商店：你获赠的装扮已被移除",
    "shop: a mystery box you held was refunded": "商店：你持有的盲盒已退款",
    "shop: a purchase was refunded": "商店：购买已退款",
    "shop: new products available": "商店：有新商品",
    "shop: your item got bought (creator program exclusive)": "商店：你的商品已售出（创作者计划专属）",
    "your item has been reviewed": "你的商品已审核",
    "your verdicts are in": "你的评审结果已出",

    // 审核与账户状态
    "account muted": "账户已被禁言",
    "account unmuted": "账户已解除禁言",
    "account restricted": "账户受到限制",
    "account restriction lifted": "账户限制已解除",
    "account restriction upheld": "账户限制维持",
    "appealed content removed": "申诉内容已移除",
    "entity appeal resolved": "申诉已处理",
    "generation access restored": "生成功能访问已恢复",
    "generation access restricted": "生成功能访问受限",
    "generation restriction upheld": "生成限制维持",
    "content rating raised": "内容分级已提高",
    "message from civitai moderation": "来自 Civitai 管理团队的私信",
    "report actioned": "举报已处理",
    "strike expired": "违规记录已过期",
    "strike issued": "收到违规记录",
    "strike removed": "违规记录已撤销",

    // Knights of New
    "knights of new order: blessed buzz granted": "新骑士团：获得祝福 Buzz",
    "knights of new order: cleansed smite": "新骑士团：净化重击",
    "knights of new order: game over": "新骑士团：游戏结束",
    "knights of new order: knight demotion": "新骑士团：骑士降级",
    "knights of new order: performance check failed": "新骑士团：表现检查未通过",
    "knights of new order: smite": "新骑士团：重击",
    "knights of new order: templar promotion": "新骑士团：圣殿骑士晋升",

    // 贴纸、混剪与提醒
    "free remix awaiting your review": "有免费混剪待你审核",
    "free sticker awaiting your review": "有免费贴纸待你审核",
    "remix awaiting your review": "有混剪待你审核",
    "sticker awaiting your review": "有贴纸待你审核",
    "review reminders": "评测提醒",
    "old model draft deletion reminder": "旧模型草稿删除提醒",
    "a sticker was accepted on your image automatically": "你图片上的贴纸已被自动接受",
    "your sticker placement was resolved": "你的贴纸放置已处理",
    "your streak ends soon": "你的连续记录即将结束",

    // Services 交易事件
    "services: new request for your service": "服务：你的服务收到新请求",
    "services: your request was accepted": "服务：你的请求已被接受",
    "services: your request was declined": "服务：你的请求被拒绝",
    "services: your request expired": "服务：你的请求已过期",
    "services: your order was delivered": "服务：你的订单已交付",
    "services: a buyer requested a revision": "服务：买家要求修改",
    "services: cancellation requested": "服务：收到取消请求",
    "services: your deal was completed": "服务：你的交易已完成",
    "services: you were paid for a deal": "服务：你已收到交易款项",
    "services: a deal was disputed": "服务：一笔交易产生争议",
    "services: a dispute was resolved": "服务：争议已解决",
    "services: your cancellation was accepted": "服务：你的取消请求已被接受",
    "services: your cancellation was declined": "服务：你的取消请求被拒绝",
    "services: a deal was canceled": "服务：一笔交易已取消",
    "services: your order completes soon": "服务：你的订单即将自动完成",
    "services: a deal is due soon": "服务：一笔交易即将到期",
    "services: a deal is past due": "服务：一笔交易已逾期",
    "services: review your order": "服务：请评价你的订单"
  });

  Object.assign(UI_DICT, {
    // 模型兼容性弹窗
    "model compatibility": "模型兼容性",
    "some resources work well together, while others may produce unexpected or lower-quality results.": "有些资源可以很好地配合，另一些组合则可能产生意外或质量下降的结果。",
    "enabling advanced mode lets you freely combine resources, but:": "开启高级模式后，你可以自由组合资源，但：",
    "results may vary, and quality is not guaranteed.": "结果可能不稳定，质量无法保证。",
    "refunds won't be given for poor results caused by incompatible resources.": "因资源不兼容导致效果不佳的，不会退款。",
    "to continue using our recommended combinations, simply close this window. you can switch to advanced mode at any time in settings.": "要继续使用我们推荐的组合，关闭此窗口即可。你随时可以在设置中切换到高级模式。",

    // 图片页标签、搜索、排序与筛选
    "recent": "最近",
    "liked": "已点赞",
    "mine": "我的",
    "search models or paste a link": "搜索模型或粘贴链接",
    "relevance": "相关度",
    "popularity": "热门度",
    "most reactions": "反应最多",
    "most comments": "评论最多",
    "time period": "时间范围",
    "day": "日",
    "week": "周",
    "month": "月",
    "year": "年",
    "media type": "媒体类型",
    "modifiers": "修饰条件",
    "include pg-13": "包含 PG-13",
    "metadata only": "仅含元数据",
    "requiring metadata": "需要元数据",
    "made on-site": "站内制作",
    "scheduled": "已排期",
    "originals only": "仅原创",
    "remixes only": "仅混剪",
    "hide challenge entries": "隐藏挑战投稿",
    "hide manually added": "隐藏手动添加",
    "hide manually-added": "隐藏手动添加",
    "hide auto-detected": "隐藏自动检测",
    "tools": "工具",
    "techniques": "技法",
    "created with...": "创作工具…",
    "apply filters": "应用筛选",
    "gallery": "图库",
    "add post": "添加帖子",
    "add review": "添加评测",
    "view post": "查看帖子",
    "remix": "混剪",
    "remixes": "混剪",
    "feed": "动态",

    // 队列空态
    "the queue is empty": "队列为空",
    "try adjusting your filters": "试试调整筛选条件",
    "try": "试试",
    "generating": "生成",
    "new images with our resources": "新图片（使用我们的资源）",
    "some new filtering options don't apply retroactively.": "部分新筛选条件不会追溯生效。",

    // Buzz 结算
    "total": "总计",
    "tips, included in the total": "小费（已计入总计）",
    "civitai tip": "Civitai 小费",
    "goes to civitai": "支付给 Civitai",
    "goes to the creators of the resources you use": "支付给你所用资源的创作者",
    "pay with": "支付方式",
    "blue buzz": "蓝色 Buzz",
    "green buzz": "绿色 Buzz",
    "how this is calculated": "如何计算",
    "generation cost breakdown": "生成费用明细",
    "base cost": "基础费用",

    // 生成器字段提示
    "controls how closely the generation follows the text prompt.": "控制生成结果多大程度遵循文本提示词。",
    "controls the noise schedule during generation, affecting quality and style.": "控制生成过程中的噪声调度，影响质量与风格。",
    "each will produce a slightly (or significantly) different result.": "每个采样器产生的结果都会有轻微或明显差异。",
    "select the upscaler model to use for enhancing image resolution.": "选择用于提升图像分辨率的放大模型。",
    "the number of iterations spent generating.": "生成所执行的迭代步数。",
    "these provide additional color and detail improvements.": "这些资源可进一步改善色彩与细节。",
    "type out what you'd like to generate in the prompt, add aspects you'd like to avoid in the negative prompt.": "在提示词中输入想生成的内容，在反向提示词中加入想避免的元素。",
    "control the scale of camera movements and subject actions. default: auto (fits most use cases).": "控制镜头运动与主体动作的幅度。默认：自动（适合大多数场景）。",
    "controls how closely the output follows the source video structure.": "控制输出在多大程度上遵循源视频结构。",
    "controls how strongly the first/last frame images guide the video generation.": "控制首帧/尾帧图像对视频生成的引导强度。",
    "high reasoning follows the prompt more closely but takes longer to generate.": "高推理更严格遵循提示词，但生成耗时更长。",
    "lower threshold for canny edge detection. lower values detect more edges.": "Canny 边缘检测的下限阈值；数值越低检测到越多边缘。",
    "upper threshold for canny edge detection. higher values only keep strong edges.": "Canny 边缘检测的上限阈值；数值越高只保留强边缘。",
    "type out what you'd like to generate.": "输入你想生成的内容。",

    // 展示位
    "what is waiting on your images, and what you have sent to other creators'.": "你的图片上有什么待处理，以及你向其他创作者发送了什么。",
    "your sticker book": "你的贴纸册",
    "received": "收到",
    "placed": "已放置",
    "only you and the placer can see these. unanswered ones expire after 48 hours.": "只有你和放置者能看到这些。未处理的请求将在 48 小时后过期。",
    "nothing waiting. placements you approve show up on your images.": "暂无待处理。你批准的展示会出现在你的图片上。",
    "you haven't placed any stickers yet.": "你还没有放置任何贴纸。",
    "open an image that accepts stickers and place one from your collection. it shows up here until the creator approves or declines it.": "打开一张允许贴纸的图片，从你的收藏中放置一个贴纸。在创作者批准或拒绝之前，它会显示在这里。",
    "nothing is waiting for your review.": "暂无待你审核的内容。",
    "sticker": "贴纸",
    "select all": "全选",
    "select all loaded": "全选已加载",

    // Hubs
    "feeds you build yourself": "你自己构建的信息流",
    "pick the creators, models and tags you want to keep an eye on. new images show up in your hub as they are posted — you never have to add them.": "选择你想留意的创作者、模型与标签。新图片发布后会自动出现在你的 Hub 中——无需手动添加。",
    "new hub": "新建 Hub",
    "how hubs work": "Hub 如何运作",
    "start another hub": "再建一个 Hub",
    "start with one of these": "从这些开始",
    "we fill the list — nothing is saved until you have looked at it.": "我们会填好列表——在你查看之前不会保存任何内容。",
    "images on my models": "我模型上的图片",
    "everything people post using your resources, in one feed.": "人们使用你的资源发布的所有内容，汇总到一个信息流。",
    "creators i follow": "我关注的创作者",
    "the people you already follow, gathered into a feed you can sort and prune.": "你已关注的创作者，汇聚成一个可排序和精简的信息流。",
    "something else": "其他",
    "name a hub and fill it with the creators, models and tags you choose.": "命名一个 Hub，并填入你选择的创作者、模型与标签。",
    "start with these": "用这些开始",
    "start empty": "从空白开始",
    "my hubs": "我的 Hub",
    "you have not made a hub yet. pick a starting point above, or make an empty one.": "你还没有创建 Hub。可从上方选择一个起点，或从空白开始。",
    "shared": "已共享",
    "edit hub": "编辑 Hub",
    "duplicate hub": "复制 Hub",
    "name": "名称",
    "anime creators i follow": "我关注的动漫创作者",
    "what goes in this hub?": "这个 Hub 里放什么？",
    "anyone with the link can view this hub": "任何拿到链接的人都能查看此 Hub",
    "hubs are private until you turn this on. turning it back off makes every link you shared stop working.": "开启前 Hub 是私有的。关闭后，你分享过的所有链接都会失效。",
    "hubs are private until you turn this on. turning it off makes every link you shared stop working.": "开启前 Hub 是私有的。关闭后，你分享过的所有链接都会失效。",
    "content levels": "内容分级",
    "sources": "来源",
    "what goes in it": "包含内容",
    "bookmarked": "已收藏",
    "search creators you follow — or paste a link": "搜索你关注的创作者——或粘贴链接",
    "you are not following anyone yet.": "你还没有关注任何人。",
    "you are not following anyone yet — search for the creators you want in here.": "你还没有关注任何人——可在这里搜索你想加入的创作者。",
    "add a creator, model or tag to start filling this hub.": "添加创作者、模型或标签，开始填充这个 Hub。",
    "never show": "永不显示",
    "keep something out": "排除某些内容",

    // 挑战弹窗
    "submit your entry": "提交参赛作品",
    "accept challenge": "接受挑战",
    "click": "点击",
    "here": "这里",
    "to see the full details, rules and prizes.": "查看完整详情、规则与奖励。"
  });

  Object.assign(UI_DICT, {
    // 通知抽屉与菜单
    "others": "其他",
    "filter by message...": "按消息筛选…",
    "hide read": "隐藏已读",
    "notification settings": "通知设置",
    "mark all read": "全部标为已读",
    "happy to have you here! come join our discord server to stay up to date with the community and updates to the platform.": "很高兴见到你！加入我们的 Discord 服务器，及时了解社区动态与平台更新。",
    "ask civbot": "咨询 CivBot",
    "report a problem": "报告问题",

    // Point pops
    "show event cosmetics": "显示活动装扮",
    "event hats on content and avatars, and hat turf": "内容与头像上的活动帽子，以及 Hat Turf",
    "point pops": "积分弹出",
    "active only: from your own reactions. all: whenever your points go up.": "仅活跃：你自己的反应时。全部：积分增加时。",
    "active only": "仅活跃",

    // 聊天
    "chat": "聊天",
    "filter by user": "按用户筛选",
    "requests": "请求",
    "archived": "已归档",
    "no chats.": "暂无聊天。",
    "chat terms": "聊天条款",
    "chats are inspected by automated systems, and moderators have full access to chat logs. discussion of illegal activities, or the sharing of illegal image content, harassment of other users, or unwanted solicitation will not be tolerated and may result in account suspension or deletion.": "聊天内容会由自动化系统检查，管理员可完整访问聊天记录。讨论违法行为、分享违法图片内容、骚扰其他用户或进行不受欢迎的招揽，均不可容忍，可能导致账户被暂停或删除。",
    "chat settings": "聊天设置",
    "who can message me": "谁可以给我发消息",
    "everyone": "所有人",
    "anyone on civitai can start a conversation with you.": "Civitai 上的任何人都可以与你开始对话。",
    "people i follow": "我关注的人",
    "everyone else is sent to requests instead of your inbox.": "其他人会被发送到“请求”，而不是收件箱。",
    "mutuals only": "仅互相关注",
    "people you and they follow each other. everyone else goes to requests.": "你们互相关注。其他人会进入“请求”。",
    "no one": "没有人",
    "nobody can start a new conversation with you.": "任何人都无法与你开始新对话。",
    "only people you follow reach your inbox. everyone else waits in requests. changing this does not move conversations you already have.": "只有你关注的人能进入收件箱，其他人会留在“请求”。更改此设置不会移动已有对话。",
    "filtering": "过滤",
    "hold messages from brand-new accounts": "拦截全新账户的消息",
    "accounts under 7 days old land in requests, never your inbox.": "注册不足 7 天的账户会进入“请求”，不会进入收件箱。",
    "appearance": "外观",
    "stacked": "堆叠",
    "one column, newest at the bottom, sender shown once per run — like discord.": "单列，最新消息在底部，同一发送者的连续消息只显示一次——类似 Discord。",
    "bubbles": "气泡",
    "your messages on the right, everyone else on the left — like whatsapp.": "你的消息在右侧，其他人的在左侧——类似 WhatsApp。"
  });

  Object.assign(UI_DICT, {
    "civitai home": "Civitai 首页",
    "browsing mode": "内容分级",
    "account menu": "账户菜单",
    "more create options": "更多创建选项",
    "toggle navigation": "切换导航",
    "open menu": "打开菜单",
    "close dialog": "关闭对话框",
    "previous image": "上一张",
    "next image": "下一张",
    "more options": "更多选项",
    "image actions": "图片操作",
    "model actions": "模型操作",
    "post actions": "帖子操作"
  });

  const SKIP_TAGS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'KBD', 'SAMP', 'TEXTAREA',
    'INPUT', 'SELECT', 'SVG', 'CANVAS', 'IFRAME', 'VIDEO', 'AUDIO',
    'OBJECT', 'EMBED', 'HEAD', 'META', 'LINK', 'TITLE', 'TEMPLATE'
  ]);

  const CJK_RE = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af\uf900-\ufaff]/;
  const LABEL_MAX_LENGTH = 400;
  const ATTRIBUTE_NAMES = ['title', 'aria-label'];
  const TITLE_PARTS = {
    'discover and create ai art': '发现与创作 AI 艺术',
    'ai art gallery': 'AI 艺术图库',
    'civitai video gallery': 'Civitai 视频图库',
    'ai-generated art showcase': 'AI 生成艺术展示',
    'civitai articles': 'Civitai 文章',
    'community guides and insights': '社区指南与洞察',
    'civitai comics': 'Civitai 漫画',
    'civitai crucibles': 'Civitai Crucible',
    'head-to-head image competitions': '一对一图片竞赛',
    'civitai changelog': 'Civitai 更新日志',
    'the latest updates to civitai': 'Civitai 最新动态',
    'civitai cosmetic shop': 'Civitai 装饰商店',
    'created with love & ai': '用爱与 AI 打造',
    'green memberships': '绿标会员',
    'civitai login': 'Civitai 登录',
    'ai art challenges': 'AI 艺术挑战',
    'generate': '生成'
  };
  const TITLE_SEGMENT_KEYS = new Set([
    'models', 'images', 'videos', 'articles', 'comics', 'hubs', 'generate',
    'login', '3d models', 'challenges', 'leaderboard', 'events', 'auctions',
    'shop', 'pricing', 'changelog', 'posts', 'storylines', 'crucibles',
    'creators', 'creator studio', 'collections', 'membership', 'bounties'
  ]);

  let enabled = true;
  try {
    enabled = GM_getValue(STORAGE_KEY, true) !== false;
  } catch (e) { /* 忽略 */ }

  const processed = new Set();
  const placeholders = new Map();
  const editorPlaceholders = new Map();
  const inputValues = new Map();
  const attributeValues = new Map();
  const scanRoots = new Set();
  let scanTimer = null;
  let toggleButton = null;
  let pageTitleRecord = null;
  let refreshTimers = [];
  let routeTimer = null;
  let historyHooksInstalled = false;
  let idleRefreshQueued = false;

  /* ---------- 词表匹配 ---------- */

  function normalize(text) {
    return text
      .replace(/[\u200b-\u200d\ufeff]/g, '')
      .replace(/[\u2018\u2019\u02bc]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function dictLookup(text) {
    const key = normalize(text).toLowerCase();
    if (!key) return '';
    if (Object.prototype.hasOwnProperty.call(UI_DICT, key)) return UI_DICT[key];
    if (key.endsWith(':')) {
      const base = key.slice(0, -1).trim();
      if (Object.prototype.hasOwnProperty.call(UI_DICT, base)) return UI_DICT[base] + '：';
    }
    if (key.endsWith('…') || key.endsWith('...')) {
      const base = key.replace(/…$|\.\.\.$/, '').trim();
      if (Object.prototype.hasOwnProperty.call(UI_DICT, base)) return UI_DICT[base] + '…';
    }
    return '';
  }

  const MONTH_NUM = {
    jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
    jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12
  };

  function dateToChinese(value) {
    const match = value.match(/^([A-Z][a-z]{2})\.?\s+(\d{1,2}),\s*(\d{4})$/);
    if (!match) return value;
    const month = MONTH_NUM[match[1].toLowerCase()];
    if (!month) return value;
    return match[3] + ' 年 ' + month + ' 月 ' + Number(match[2]) + ' 日';
  }

  function timeToChinese(value) {
    const match = value.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!match) return value;
    let hour = parseInt(match[1], 10);
    const period = match[3].toUpperCase();
    if (period === 'PM' && hour < 12) hour += 12;
    if (period === 'AM' && hour === 12) hour = 0;
    return String(hour).padStart(2, '0') + ':' + match[2];
  }

  function patternTranslate(text) {
    let match = text.match(/^member since (.+)$/i);
    if (match) return '加入于 ' + dateToChinese(match[1]);
    match = text.match(/^added (.+?)\s*[·•]\s*no pushes yet$/i);
    if (match) return '添加于 ' + dateToChinese(match[1]) + ' · 暂无推送';
    match = text.match(/^(\d+) of (\d+) used$/i);
    if (match) return '已用 ' + match[1] + '/' + match[2];
    match = text.match(/^resets (\d{1,2}:\d{2}\s*(?:AM|PM)) tomorrow$/i);
    if (match) return '明天 ' + timeToChinese(match[1]) + ' 重置';
    const days = {
      mon: '周一', tue: '周二', wed: '周三', thu: '周四',
      fri: '周五', sat: '周六', sun: '周日'
    };
    match = text.match(/^resets (mon|tue|wed|thu|fri|sat|sun)\s+(.+)$/i);
    if (match) return days[match[1].toLowerCase()] + ' ' + timeToChinese(match[2]) + ' 重置';
    match = text.match(/^resets (.+)$/i);
    if (match) return '重置：' + timeToChinese(match[1]);
    match = text.match(/^not enough: ([\d,]+) more needed$/i);
    if (match) return '还差 ' + match[1] + ' 个';
    match = text.match(/^ends on (.+)$/i);
    if (match) return '结束于 ' + dateToChinese(match[1]);
    match = text.match(/^showing (\d+) of (\d+) creators you follow$/i);
    if (match) return '显示 ' + match[1] + '/' + match[2] + ' 位你关注的创作者';
    match = text.match(/^placed (.+)$/i);
    if (match) return '放置于 ' + dateToChinese(match[1]);
    match = text.match(/^just now$/i);
    if (match) return '刚刚';
    match = text.match(/^(\d+) minutes? ago$/i);
    if (match) return match[1] + ' 分钟前';
    match = text.match(/^(\d+) hours? ago$/i);
    if (match) return match[1] + ' 小时前';
    match = text.match(/^(\d+) days? ago$/i);
    if (match) return match[1] + ' 天前';
    return '';
  }

  function translateTitleSegment(segment) {
    const text = normalize(segment);
    if (!text || CJK_RE.test(text)) return '';
    const key = text.toLowerCase();
    const hit = TITLE_PARTS[key] ||
      (TITLE_SEGMENT_KEYS.has(key) ? dictLookup(text) : '');
    return hit && hit !== text ? hit : '';
  }

  function translatePageTitle(raw) {
    const title = normalize(raw);
    if (!title || CJK_RE.test(title)) return '';
    const direct = TITLE_PARTS[title.toLowerCase()];
    if (direct) return direct;

    const tokens = title.split(/(\s*[|–—]\s*|\s+-\s+)/);
    if (tokens.length < 3) return '';
    let changed = false;
    const out = tokens.map(token => {
      if (/^\s*[|–—]\s*$/.test(token) || /^\s+-\s+$/.test(token)) return token;
      const hit = translateTitleSegment(token);
      if (hit) {
        changed = true;
        return hit;
      }
      return token;
    }).join('');
    return changed ? out : '';
  }

  function translateDocumentTitle() {
    if (!enabled) return;
    const current = document.title;
    if (!current) return;
    if (pageTitleRecord && current === pageTitleRecord.trans) return;
    const translated = translatePageTitle(current);
    if (translated && translated !== current) {
      pageTitleRecord = { orig: current, trans: translated };
      document.title = translated;
      return;
    }
    if (pageTitleRecord && current !== pageTitleRecord.orig && current !== pageTitleRecord.trans) {
      pageTitleRecord = null;
    }
  }

  function restoreDocumentTitle() {
    if (pageTitleRecord && document.title === pageTitleRecord.trans) {
      document.title = pageTitleRecord.orig;
    }
    pageTitleRecord = null;
  }

  function setPhraseText(node, text) {
    if (!node || node.nodeType !== 3) return;
    if (node.data === text) return;
    node.__cvz = { orig: node.data, trans: text };
    processed.add(node);
    node.data = text;
  }

  function firstTextNode(element) {
    for (let node = element.firstChild; node; node = node.nextSibling) {
      if (node.nodeType === 3 && node.data.trim()) return node;
    }
    return null;
  }

  function handleLinkedSentence(node, trimmed) {
    const next = node.nextSibling;
    const after = next && next.nextSibling;
    if (!next || next.nodeType !== 1 || !after || after.nodeType !== 3) return false;
    const linkText = normalize(next.textContent || '');
    const afterText = normalize(after.data);
    if (trimmed === 'Try' && (linkText === 'generating' || linkText === '生成') &&
        /^new images with our resources$/i.test(afterText)) {
      setPhraseText(node, '用我们的资源');
      setPhraseText(firstTextNode(next), '生成');
      setPhraseText(after, '新图片');
      return true;
    }
    if (trimmed === 'Click' && (linkText === 'here' || linkText === '这里') &&
        /^to see the full details, rules and prizes\.$/i.test(afterText)) {
      setPhraseText(node, '点击');
      setPhraseText(firstTextNode(next), '这里');
      setPhraseText(after, '查看完整详情、规则与奖励。');
      return true;
    }
    return false;
  }

  function isAllowedParent(element) {
    if (!element || !element.isConnected) return false;
    const tag = (element.tagName || '').toUpperCase();
    if (SKIP_TAGS.has(tag)) return false;
    if (element.namespaceURI && element.namespaceURI !== 'http://www.w3.org/1999/xhtml') return false;
    if (element.closest('svg, math')) return false;
    if (element.closest('#cvz-host')) return false;
    if (element.isContentEditable) return false;
    if (element.closest('[contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]')) return false;
    if (element.closest('[translate="no"], .notranslate')) return false;
    return true;
  }

  /* 名字与用户内容所在区域：模型名、用户名、标签链接、模型详情页标题 */
  function isProtectedZone(element) {
    const userLink = element.closest('a[href*="/user/"]');
    if (userLink) {
      const href = userLink.getAttribute('href') || '';
      let path = href;
      try { path = new URL(href, location.origin).pathname; } catch (e) { /* 保持原样 */ }
      const match = path.match(/^\/user\/([^/]+)(\/.*)?$/);
      if (match) {
        const root = decodeURIComponent(match[1]);
        const rest = match[2] || '';
        const rootIsFeature = ['account', 'buzz-dashboard', 'placements'].includes(root);
        if (!rest && !rootIsFeature) {
          const label = normalize(userLink.textContent || '').toLowerCase();
          const isProfileMenuLabel = label === 'your profile' || label === 'my profile';
          if (!isProfileMenuLabel) return true;
        }
      }
    }
    const modelLink = element.closest('a[href*="/models/"]');
    if (modelLink) {
      const href = modelLink.getAttribute('href') || '';
      if (/\/models\/\d/.test(href)) return true;
    }
    if (element.closest('h1') && /\/models\/\d/.test(location.pathname) &&
        !element.closest('[role="dialog"], [role="alertdialog"], .mantine-Drawer-root, .mantine-Modal-root')) return true;
    if (element.closest('a[href*="tags="], a[href*="/tags/"]')) return true;
    return false;
  }

  /* ---------- 文本替换与还原 ---------- */

  function writeTranslation(node, raw, translation) {
    const leading = raw.match(/^\s*/)[0];
    const trailing = raw.match(/\s*$/)[0];
    const output = leading + translation + trailing;
    if (node.data === output) return;
    node.__cvz = { orig: raw, trans: output };
    processed.add(node);
    node.data = output;
  }

  function translateTextNode(node) {
    if (!enabled || !node || node.nodeType !== 3 || !node.isConnected) return;
    const parent = node.parentElement;
    if (!parent || !isAllowedParent(parent)) return;

    if (node.__cvz) {
      if (node.data === node.__cvz.trans) return;
      processed.delete(node);
      node.__cvz = null;
    }

    const raw = node.data;
    const trimmed = raw.trim();
    if (!trimmed || trimmed.length > LABEL_MAX_LENGTH) return;
    if (!/[A-Za-z]/.test(trimmed)) return;
    if (CJK_RE.test(trimmed)) return;
    if (isProtectedZone(parent)) return;

    if (handleLinkedSentence(node, trimmed)) return;

    if (trimmed === 'Free') {
      const next = node.nextSibling;
      const after = next && next.nextSibling;
      let nounNode = next;
      let tailNode = after;
      if (!(next && next.nodeType === 1 && after && after.nodeType === 3)) {
        const holder = node.parentElement;
        const sibling = holder && holder.nextElementSibling;
        nounNode = sibling;
        tailNode = sibling && sibling.nextElementSibling;
      }
      if (nounNode && tailNode) {
        const noun = normalize(nounNode.textContent || '').toLowerCase();
        const tail = normalize(tailNode.textContent || tailNode.data || '').toLowerCase();
        if (['sticker', 'stickers', 'submission', 'submissions'].includes(noun) &&
            tail === "you'll accept") {
          setPhraseText(node, '可接受的免费');
          setPhraseText(firstTextNode(nounNode), noun.indexOf('sticker') === 0 ? '贴纸' : '投稿');
          setPhraseText(firstTextNode(tailNode) || tailNode, '数量');
          return;
        }
      }
    }

    if (trimmed === 'No') {
      const next = node.nextSibling;
      const after = next && next.nextSibling;
      if (next && next.nodeType === 1 && after && after.nodeType === 3 &&
          /^\s*yet\.?\s*$/i.test(after.data)) {
        const middle = next.textContent.trim();
        if (CJK_RE.test(middle) || dictLookup(middle)) {
          node.__cvz = { orig: raw, trans: '暂无' };
          processed.add(node);
          node.data = '暂无';
          if (after.data !== '。') {
            after.__cvz = { orig: after.data, trans: '。' };
            processed.add(after);
            after.data = '。';
          }
          return;
        }
      }
    }

    const patterned = patternTranslate(trimmed);
    if (patterned) {
      writeTranslation(node, raw, patterned);
      return;
    }

    const hit = dictLookup(trimmed);
    if (!hit || hit === trimmed) return;
    writeTranslation(node, raw, hit);
  }

  function translatePlaceholder(element) {
    if (!element || !element.isConnected) return;
    const current = element.getAttribute('placeholder') || '';
    if (!current.trim() || !/[A-Za-z]/.test(current)) return;
    const record = placeholders.get(element);
    if (record && current === record.trans) return;
    const hit = dictLookup(current);
    if (hit && hit !== current) {
      placeholders.set(element, { orig: current, trans: hit });
      element.setAttribute('placeholder', hit);
    } else if (record) {
      placeholders.delete(element);
    }
  }

  function translateEditorPlaceholder(element) {
    if (!element || !element.isConnected) return;
    if (element.closest('#cvz-host')) return;
    const current = element.getAttribute('data-placeholder') || '';
    if (!current.trim() || !/[A-Za-z]/.test(current)) return;
    const record = editorPlaceholders.get(element);
    if (record && current === record.trans) return;
    const hit = dictLookup(current);
    if (hit && hit !== current) {
      editorPlaceholders.set(element, { orig: current, trans: hit });
      element.setAttribute('data-placeholder', hit);
    } else if (record) {
      editorPlaceholders.delete(element);
    }
  }

  function scanEditorPlaceholders(root) {
    if (!enabled || !root) return;
    const list = [];
    if (root.nodeType === 9) {
      document.querySelectorAll('[data-placeholder]').forEach(el => list.push(el));
    } else if (root.nodeType === 1) {
      if (root.matches && root.matches('[data-placeholder]')) list.push(root);
      if (root.querySelectorAll) root.querySelectorAll('[data-placeholder]').forEach(el => list.push(el));
    }
    for (const element of list) translateEditorPlaceholder(element);
  }

  function translateReadonlyValue(element) {
    if (!element.isConnected || element.tagName !== 'INPUT' || !element.readOnly) return;
    if (element.type && element.type !== 'text' && element.type !== 'search') return;
    const current = element.value;
    if (!current || !/[A-Za-z]/.test(current)) return;
    const record = inputValues.get(element);
    if (record && current === record.trans) return;
    const hit = dictLookup(current);
    if (hit && hit !== current) {
      inputValues.set(element, { orig: current, trans: hit });
      element.value = hit;
    }
  }

  function shouldTranslateAttributeValue(value) {
    const text = normalize(value);
    if (!text || text.length > 200) return false;
    if (!/[A-Za-z]/.test(text) || CJK_RE.test(text)) return false;
    if (/^(https?:\/\/|www\.)/i.test(text)) return false;
    if (/^[\w.+-]+@[\w.-]+\.\w+$/.test(text)) return false;
    const letters = text.match(/[A-Za-z]/g);
    return !!letters && letters.length >= 2;
  }

  function isAttributeEligible(element) {
    if (!element || element.nodeType !== 1 || !element.isConnected) return false;
    if (element.closest('#cvz-host')) return false;
    const tag = (element.tagName || '').toUpperCase();
    if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'KBD', 'SAMP', 'SVG', 'CANVAS',
      'IFRAME', 'VIDEO', 'AUDIO', 'OBJECT', 'EMBED', 'HEAD', 'META', 'LINK', 'TITLE',
      'TEMPLATE'].includes(tag)) return false;
    if (element.closest('svg, math')) return false;
    if (element.closest('[translate="no"], .notranslate')) return false;
    if (element.closest('[contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]')) return false;
    if (isProtectedZone(element)) return false;
    return true;
  }

  function translateElementAttribute(element, name) {
    if (!enabled || !ATTRIBUTE_NAMES.includes(name)) return;
    if (!isAttributeEligible(element)) return;
    const raw = element.getAttribute(name);
    if (!raw || !shouldTranslateAttributeValue(raw)) return;
    const hit = dictLookup(raw) || patternTranslate(raw);
    if (!hit || hit === raw) return;
    let record = attributeValues.get(element);
    if (!record) {
      record = {};
      attributeValues.set(element, record);
    }
    record[name] = { orig: raw, trans: hit };
    if (element.getAttribute(name) !== hit) element.setAttribute(name, hit);
  }

  function scanAttributes(root) {
    if (!enabled || !root) return;
    const list = [];
    if (root.nodeType === 9) {
      document.querySelectorAll('[title], [aria-label]').forEach(el => list.push(el));
    } else if (root.nodeType === 1) {
      if (root.matches && root.matches('[title], [aria-label]')) list.push(root);
      if (root.querySelectorAll) root.querySelectorAll('[title], [aria-label]').forEach(el => list.push(el));
    }
    for (const element of list) {
      if (element.closest('#cvz-host')) continue;
      for (const name of ATTRIBUTE_NAMES) {
        if (element.hasAttribute(name)) translateElementAttribute(element, name);
      }
    }
  }

  function scanInputs(root) {
    if (!enabled || !root) return;
    const list = [];
    if (root.nodeType === 9) {
      document.querySelectorAll('input, textarea').forEach(el => list.push(el));
    } else if (root.nodeType === 1) {
      if (root.matches && root.matches('input, textarea')) list.push(root);
      if (root.querySelectorAll) root.querySelectorAll('input, textarea').forEach(el => list.push(el));
    }
    for (const element of list) {
      if (element.closest('#cvz-host')) continue;
      translatePlaceholder(element);
      translateReadonlyValue(element);
    }
    scanEditorPlaceholders(root);
  }

  function scan(root) {
    if (!enabled || !root) return;
    if (root.nodeType === 3) {
      translateTextNode(root);
      return;
    }
    if (root.nodeType === 9) root = root.documentElement;
    if (!root || root.nodeType !== 1) return;
    if (!isAllowedParent(root)) return;

    scanInputs(root);
    scanAttributes(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
  }

  function scheduleScan() {
    if (scanTimer) return;
    scanTimer = setTimeout(() => {
      scanTimer = null;
      const roots = Array.from(scanRoots);
      scanRoots.clear();
      for (const root of roots) {
        if (root.isConnected) scan(root);
      }
    }, 180);
  }

  function restoreAll() {
    restoreDocumentTitle();
    for (const node of processed) {
      try {
        if (node && node.__cvz) {
          if (node.isConnected && node.data === node.__cvz.trans) node.data = node.__cvz.orig;
          node.__cvz = null;
        }
      } catch (e) { /* 忽略 */ }
    }
    processed.clear();

    for (const [element, record] of placeholders) {
      try {
        if (element.isConnected && element.getAttribute('placeholder') === record.trans) {
          element.setAttribute('placeholder', record.orig);
        }
      } catch (e) { /* 忽略 */ }
    }
    placeholders.clear();

    for (const [element, record] of editorPlaceholders) {
      try {
        if (element.isConnected && element.getAttribute('data-placeholder') === record.trans) {
          element.setAttribute('data-placeholder', record.orig);
        }
      } catch (e) { /* 忽略 */ }
    }
    editorPlaceholders.clear();

    for (const [element, record] of inputValues) {
      try {
        if (element.isConnected && element.value === record.trans) element.value = record.orig;
      } catch (e) { /* 忽略 */ }
    }
    inputValues.clear();

    for (const [element, records] of attributeValues) {
      try {
        if (!element.isConnected) continue;
        for (const name of ATTRIBUTE_NAMES) {
          const record = records[name];
          if (!record) continue;
          if (element.getAttribute(name) === record.trans) element.setAttribute(name, record.orig);
        }
      } catch (e) { /* 忽略 */ }
    }
    attributeValues.clear();
  }

  /* ---------- 开关 ---------- */

  function saveEnabled(value) {
    try {
      GM_setValue(STORAGE_KEY, !!value);
    } catch (e) { /* 忽略 */ }
  }

  function updateButton() {
    if (!toggleButton) return;
    toggleButton.classList.toggle('on', enabled);
    toggleButton.textContent = enabled ? '译' : '原';
    toggleButton.title = enabled
      ? 'Civitai 界面中文化：已开启（Alt+T 关闭）'
      : 'Civitai 界面中文化：已关闭（Alt+T 开启）';
  }

  function setEnabled(next) {
    const value = !!next;
    if (value === enabled) {
      updateButton();
      return;
    }
    enabled = value;
    saveEnabled(enabled);
    if (enabled) activateTranslation();
    else deactivateTranslation();
    updateButton();
  }

  function activateTranslation() {
    if (document.body) scan(document.body);
    translateDocumentTitle();
    scheduleRescanBurst();
  }

  function deactivateTranslation() {
    clearRefreshTimers();
    if (routeTimer) {
      clearTimeout(routeTimer);
      routeTimer = null;
    }
    restoreAll();
  }

  function clearRefreshTimers() {
    for (const timer of refreshTimers) clearTimeout(timer);
    refreshTimers = [];
  }

  function refreshAll() {
    if (!enabled || !document.body) return;
    scan(document.body);
    translateDocumentTitle();
  }

  function scheduleRescanBurst() {
    clearRefreshTimers();
    for (const delay of [500, 1800, 4500]) {
      refreshTimers.push(setTimeout(() => {
        if (enabled) refreshAll();
      }, delay));
    }
  }

  function refreshOnIdle() {
    if (!enabled || document.hidden || idleRefreshQueued) return;
    idleRefreshQueued = true;
    const run = () => {
      idleRefreshQueued = false;
      if (enabled) refreshAll();
    };
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(run, { timeout: 2000 });
    } else {
      setTimeout(run, 400);
    }
  }

  function handleRouteChange() {
    if (!enabled) return;
    if (routeTimer) clearTimeout(routeTimer);
    routeTimer = setTimeout(() => {
      routeTimer = null;
      if (!enabled) return;
      refreshAll();
      scheduleRescanBurst();
    }, 350);
  }

  function setupHistoryHooks() {
    if (historyHooksInstalled) return;
    historyHooksInstalled = true;
    for (const method of ['pushState', 'replaceState']) {
      const original = history[method];
      if (typeof original !== 'function') continue;
      history[method] = function (...args) {
        const result = original.apply(this, args);
        handleRouteChange();
        return result;
      };
    }
    window.addEventListener('popstate', handleRouteChange);
  }

  /* ---------- 页面观察 ---------- */

  const observer = new MutationObserver(records => {
    if (!enabled) return;
    let dirty = false;
    for (const record of records) {
      if (record.type === 'attributes') {
        const element = record.target;
        if (!element || element.nodeType !== 1) continue;
        const name = record.attributeName;
        if (name === 'placeholder') translatePlaceholder(element);
        else if (name === 'data-placeholder') translateEditorPlaceholder(element);
        else if (ATTRIBUTE_NAMES.includes(name)) translateElementAttribute(element, name);
      } else if (record.type === 'characterData') {
        const node = record.target;
        if (!node || node.nodeType !== 3) continue;
        if (node.__cvz && node.data === node.__cvz.trans) continue;
        translateTextNode(node);
      } else if (record.type === 'childList') {
        for (const added of record.addedNodes) {
          if (added.nodeType === 3) {
            translateTextNode(added);
          } else if (added.nodeType === 1) {
            if (added.id === 'cvz-host') continue;
            scanRoots.add(added);
            dirty = true;
          }
        }
      }
    }
    if (dirty) scheduleScan();
  });

  function setupHotkey() {
    document.addEventListener('keydown', event => {
      if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.code !== 'KeyT') return;
      const target = event.target;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      event.preventDefault();
      setEnabled(!enabled);
    }, true);
  }

  function cleanup() {
    for (const node of processed) {
      if (!node.isConnected) processed.delete(node);
    }
    for (const [element] of placeholders) {
      if (!element.isConnected) placeholders.delete(element);
    }
    for (const [element] of editorPlaceholders) {
      if (!element.isConnected) editorPlaceholders.delete(element);
    }
    for (const [element] of inputValues) {
      if (!element.isConnected) inputValues.delete(element);
    }
    for (const [element] of attributeValues) {
      if (!element.isConnected) attributeValues.delete(element);
    }
  }

  function collectUnmatched() {
    const found = new Set();
    if (!document.body) return [];

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (found.size > 800) break;
      const parent = node.parentElement;
      if (!parent || !isAllowedParent(parent) || isProtectedZone(parent)) continue;
      if (parent.closest('.markdown-body')) continue;
      if (node.__cvz) continue;
      const raw = node.data;
      const trimmed = raw && raw.trim();
      if (!trimmed || trimmed.length < 2 || trimmed.length > 160) continue;
      if (!/[A-Za-z]/.test(trimmed) || CJK_RE.test(trimmed)) continue;
      if (/^(https?:\/\/|www\.)/i.test(trimmed)) continue;
      if (/^[\w.+-]+@[\w.-]+\.\w+$/.test(trimmed)) continue;
      const letters = trimmed.match(/[A-Za-z]/g);
      if (!letters || letters.length < 2) continue;
      if (dictLookup(trimmed) || patternTranslate(trimmed)) continue;
      found.add(trimmed);
    }

    for (const element of document.querySelectorAll('[title], [aria-label]')) {
      if (found.size > 800) break;
      if (!isAttributeEligible(element)) continue;
      for (const name of ATTRIBUTE_NAMES) {
        const raw = element.getAttribute(name);
        if (!raw || !shouldTranslateAttributeValue(raw)) continue;
        if (dictLookup(raw) || patternTranslate(raw)) continue;
        found.add(name + ': ' + normalize(raw));
      }
    }

    return Array.from(found).sort();
  }

  function setupMenuCommands() {
    if (typeof GM_registerMenuCommand !== 'function') return;
    const register = (label, handler) => {
      try { GM_registerMenuCommand(label, handler); } catch (e) { /* 忽略 */ }
    };
    register('开启中文化', () => setEnabled(true));
    register('关闭中文化', () => setEnabled(false));
    register('重新扫描当前页', () => {
      refreshAll();
      console.info('[Civitai 中文化] 已重新扫描当前页');
    });
    register('扫描未翻译文案', () => {
      const list = collectUnmatched();
      console.info('[Civitai 中文化] 未命中文案 ' + list.length + ' 条', list);
    });
  }

  function setupDebugApi() {
    window.__cvzZh = {
      version: SCRIPT_VERSION,
      refresh: () => refreshAll(),
      unmatched: () => collectUnmatched(),
      get enabled() { return enabled; }
    };
    try {
      document.documentElement.setAttribute('data-cvz-version', SCRIPT_VERSION);
    } catch (e) { /* 忽略 */ }
    console.info('[Civitai 中文化] v' + SCRIPT_VERSION + ' 已加载');
  }

  /* ---------- 开关按钮 ---------- */

  const CSS = `
    :host { all: initial; }
    .cvz-btn {
      position: fixed; right: 16px; bottom: 180px; z-index: 2147483647;
      width: 34px; height: 34px; padding: 0; border-radius: 50%;
      border: 1px solid rgba(255,255,255,.18); background: #1f2430; color: #fff;
      font: 13px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif;
      cursor: pointer; display: flex; align-items: center; justify-content: center;
      box-shadow: 0 4px 14px rgba(0,0,0,.35); user-select: none;
    }
    .cvz-btn.on { background: #2f6fed; border-color: #4c8bff; }
    .cvz-btn:hover { filter: brightness(1.15); }
  `;

  function initUI() {
    const host = document.createElement('div');
    host.id = 'cvz-host';
    host.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;z-index:2147483647;';

    const shadow = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = CSS;
    shadow.appendChild(style);

    toggleButton = document.createElement('button');
    toggleButton.type = 'button';
    toggleButton.className = 'cvz-btn';
    toggleButton.setAttribute('aria-label', '切换 Civitai 界面中文化');
    toggleButton.addEventListener('click', () => setEnabled(!enabled));
    shadow.appendChild(toggleButton);

    document.documentElement.appendChild(host);
    updateButton();
  }

  initUI();
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['title', 'aria-label', 'placeholder', 'data-placeholder']
  });
  setupHotkey();
  setupHistoryHooks();
  setupMenuCommands();
  setupDebugApi();
  setInterval(() => { if (enabled) scanInputs(document); }, 2000);
  setInterval(refreshOnIdle, 5000);
  setInterval(cleanup, 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && enabled) refreshAll();
  });

  if (enabled) activateTranslation();
  else updateButton();
})();