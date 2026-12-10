---
title: 3x-ui
cover: /img/covers/3x-ui.jpg
date: 2026-12-09 12:00:00
updated: 2026-12-09 12:00:00
description: 3x-ui搭建mcp
comment: true
---

## 准备工作

一键更改root密码

```
echo root:ZKrjSvGT9n5jXAfa |sudo chpasswd root  
sudo sed -i 's/^#\?PermitRootLogin.*/PermitRootLogin yes/g' /etc/ssh/sshd_config  
sudo sed -i 's/^#\?PasswordAuthentication.*/PasswordAuthentication yes/g' /etc/ssh/sshd_config  
sudo reboot
```

Copy

## 第一步 3X-UI技能安装：【[点击进入](https://github.com/slobys/manage-3x-ui)】

在 Codex 中可直接发送下面这句话，让内置的技能安装器按当前配置安装

```
请用 $skill-installer 安装 https://github.com/slobys/manage-3x-ui/tree/main/skills/manage-3x-ui
```

Copy

## 第二步 在 3X-UI 开启 MCP，复制令牌

1. 登录 3X-UI 面板，进入**设置 → 安全 → API Token**。
2. 开启 **MCP 服务**，保存设置。
3. 新建一枚令牌，名称可以填 `codex`，权限选择**管理员（Admin）**。创建后复制令牌，第三步要用。

## 第三步 在 Codex 添加 MCP 地址

打开 Codex，进入**插件 → MCP → 添加**，选择添加 MCP 服务器。名称填 `3x-ui`，连接类型选 **Streamable HTTP**。

URL 要保留面板的域名、端口和自定义入口路径。假设登录入口是 `https://panel.example.com:8443/demo/`，在末尾接上 `panel/api/mcp`，就得到完整地址：

```
https://panel.example.com:8443/demo/panel/api/mcp
```

Copy

## 第四步 把令牌填进「标头」

按下表填写。用这种方式，可以直接在 Codex 里完成配置。

| 界面上的位置 | 填写内容 |
| --- | --- |
| Bearer 令牌环境变量 | 留空 |
| 标头 → 键 | Authorization |
| 标头 → 值 | Bearer 你的API令牌 |
| 来自环境变量的标头 | 留空 |

## 注意

把 `你的API令牌` 换成第一步复制的内容。`Bearer` 后面留一个英文空格。如果复制的内容已经带有该前缀，整串粘贴即可。填好后点**保存**。

## 第四步 查一次 Xray 状态

在 Codex 新开一个对话，发送下面这句话：

> 请调用 3x-ui MCP，查询 Xray 当前的运行状态和版本号。只查询，不修改配置。