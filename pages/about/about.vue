<template>
	<div class="introduce">
		<image src="/static/logo.png" style="width: 150px;height: 150px;border-radius: 30px;"></image>
		<text style="color: grey;font-size: 14px;margin: 10px 0;">Version 1.1.2</text>
		<text style="margin: 0 35px;font-size: 16px;text-align: center;">小城知讯是提供重庆城市科技学院即时信息的平台，并提供待办功能记录重要事情。</text>
	</div>
	<div class="version_box">
		<text style="font-size: 22px;font-weight: bold;margin: 15px 0 0 13px;color: white;">历史版本</text>
		<div class="function_item" v-for="item in versionList">
			<div style="font-weight: bold;font-size: 20px;margin: 10px 15px 0 10px;display: flex; flex-direction: row;align-items: center;">
				<text>{{ item.version }}</text>
				<div v-if="item.mode==='Gamma'" style="display: flex;flex-direction: column;margin-left: 5px;background-color:green;border-radius:4px;justify-content: center;">
					<text style="color: white;font-size: 10px;margin: 3px;">{{ item.mode }}</text>
				</div>
				<div v-if="item.mode==='Beta'" style="display: flex;flex-direction: column;margin-left: 5px;background-color:#007aff;border-radius:4px;justify-content: center;">
					<text style="color: white;font-size: 10px;margin: 3px;">{{ item.mode }}</text>
				</div>
				<div v-if="item.mode==='Alpha'" style="display: flex;flex-direction: column;margin-left: 5px;background-color:red;border-radius:4px;justify-content: center;">
					<text style="color: white;font-size: 10px;margin: 3px;">{{ item.mode }}</text>
				</div>
			</div>
			<text style="font-size: 16px;color: grey;line-height: 22px;margin: 5px 0 10px 10px;">{{ item.intro }}</text>
		</div>
	</div>
</template>

<script>
	export default {
		onShareAppMessage(){},
		onShareTimeline(){},
		data() {
			return {
				versionList:[
					{
						"version":'V 1.1.2',
						"intro":'·优化界面交互\n·新增常见问题板块',
						"mode":'Beta',
					},
					{
						"version":'V 1.1.1',
						"intro":'·优化文件下载的缓存机制',
						"mode":'Alpha',
					},
					{
						"version":'V 1.1.0',
						"intro":'·新增待办修改功能\n·新增复习资料、各类文件、通知文件板块',
						"mode":'Beta',
					},
					{
						"version":'V 1.0.2',
						"intro":'·优化事件广场的视觉效果\n·事件广场新增排序',
						"mode":'Alpha',
					},
					{
						"version":'V 1.0.1',
						"intro":'·修复未登录状况下广场界面异常问题\n·修复非ASCII码显示异常问题\n·修复年级显示不完全问题',
						"mode":'Beta',
					},
					{
						"version":'V 1.0.0',
						"intro":'·提供本地备忘录功能\n·新增微信登陆方式\n·新增信息同步功能\n·新增校内信息广场',
						"mode":'Beta',
					}
				],
			}
		},
		methods: {
			
		}
	}
</script>

<style>
	template{
		height: 100%;
	}
	.introduce{
		height: 100%;
		margin-top: 100px;
		display: flex;
		flex-direction: column;
		justify-content:center;
		align-items: center;
	}
	.version_box{
		height: 500px;
		display: flex;
		flex-direction: column;
		margin: 0 auto;
		border-radius: 16px;
		background: linear-gradient(180deg,#43a2f8 0%,#ffffff 100%);
		margin: 0 5px;
		flex: 1;
	}
	.function_item{
		box-shadow: 0 5px 10px #43a2f8;
		background-color: white;
		margin: 15px 15px;
		border-radius: 16px;
		display: flex;
		flex-direction: column;
	}
</style>
