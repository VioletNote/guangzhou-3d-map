# 底层思路：使用 bing-image-downloader 库，直接调用必应图片搜索的底层接口，绕过人工点击，实现批量精准下载。
# 运行前准备：
# 1. 确保你的电脑安装了 Python
# 2. 打开命令行 (CMD/Terminal)，运行: pip install bing-image-downloader

from bing_image_downloader import downloader
import os

# 这是你提供的广州景区完整名单
scenic_spots = [
    "广州塔", "花城广场", "东山口", "陈家祠", "永庆坊", "广州文化公园",
    "流花湖公园", "荔枝湾", "沙面岛", "荔湾湖公园", "粤剧艺术博物馆", 
    "越秀公园", "北京路步行街", "光孝寺", "六榕寺", "海心沙亚运公园", 
    "广东省博物馆", "广州图书馆", "海珠湿地公园", "二沙岛艺术公园", 
    "云台花园", "西汉南越王博物馆", "南越王宫署遗址"
]

def download_images():
    print("开始为你自动搜索并下载广州景点的真实高清图片...\n")
    
    # 设置下载的主目录
    output_dir = "广州景区高清图集"
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    # 遍历每个景点
    for spot in scenic_spots:
        print(f"正在搜索: 【{spot}】 的高清图片...")
        
        # 核心搜索词，加上"风景"、"高清"以提高准确率
        search_query = f"广州 {spot} 风景 高清"
        
        try:
            # 调用底层接口下载
            downloader.download(
                search_query, 
                limit=3,  # 每个景点下载 3 张
                output_dir=output_dir, # 下载到指定目录
                adult_filter_off=True, 
                force_replace=False, 
                timeout=60, 
                verbose=False # 关闭繁琐的日志输出
            )
            print(f"✅ 【{spot}】 图片下载完成！")
        except Exception as e:
            print(f"❌ 下载 【{spot}】 时遇到错误: {e}")

    print(f"\n🎉 全部完成！请查看你电脑上的 '{output_dir}' 文件夹。")

if __name__ == "__main__":
    download_images()