<template>
	<view class="content">
		<div class="my_work_box" id="myworkbox" @touchmove.stop.prevent="() => {}">
			<div class="titlebox">
				<image src="/static/arrow-left.png" style="height: 23px;width: 23px;margin-right: 5px;"
					@click="toback()"></image>
				<text style="color: black;font-size: 21px;font-weight:bold">常见问题</text>
			</div>
		</div>
		<view class="faq-section">
			<view class="faq-title">常见问题解答</view>
			<view class="faq-vertical-list">
				<view v-for="(item, index) in generalQuestions" :key="'g'+index" class="faq-item"
					@click="toggleCard(index)">
					<view class="faq-question">
						<text>{{ item.q }}</text>
						<view class="faq-arrow" :class="{ 'active': activeIndex === index }">
							<uni-icons type="down" class="uni"></uni-icons>
						</view>
					</view>
					<view class="faq-answer" v-show="activeIndex===index">
						<text>{{item.a}}</text>
					</view>
				</view>
			</view>
		</view>
		<button open-type="contact" bindcontact="handleContact" session-from="sessionFrom" plain="true" style="
		    font-size: 14px;
		    color: #007aff;
		    margin: 15px auto;
		    padding: 0;
		    background: #f8f8f8;
		    border: none;
		    display: inline-block;
		  ">
			没找到想要的答案？联系人工客服
		</button>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				generalQuestions: [{
						q: '待办页面出现信息错乱/白屏情况',
						a: '请检查是否登陆账号，或在微信下拉窗中，长按本小程序拖至删除，再重新打开小程序'
					},
					{
						q: '账户登录异常/失败',
						a: '请检查网络环境，或尝试重新登录。'
					},
					{
						q: '广场资料无法下载',
						a: '请检查网络环境，若多次下载失败，请稍后再试。'
					},
					{
						q: '我想提供资料文件',
						a: '投稿邮箱为service@lemonscloud.cn，投稿文件格式为非PDF文件，并在邮件正文备注适用该资料的科目名称以及开课时间和专业'
					},
					{
						q: '我发现了BUG',
						a: '点击下方蓝色字体，将问题反馈给客服'
					}
				],
				activeIndex: null,
				otherIndex: null
			}
		},
		methods: {
			toggleCard(index) {
				this.activeIndex = this.activeIndex === index ? null : index;
			},
			clickOther(index) {
				this.otherIndex = this.otherIndex === index ? null : index;
			},
			toback() {
				if (getCurrentPages().length > 1) {
					uni.navigateBack({ delta: 1 }); 
				} else {
					uni.redirectTo({
						url: '/pages/index/my'
					});
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		margin-top: 11%;
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: left;
		justify-content: center;
	}

	.titlebox {
		top: 0;
		display: flex;
		flex-direction: row;
		align-items: center;
		margin-left: 3px;
		letter-spacing: 1px;
	}

	.my_work_box {
		margin: 10px 5px;
		display: flex;
		flex-direction: column;
		align-items: left;
		justify-content: center;
	}

	.faq-title {
		font-weight: bold;
		font-size: 18px;
		margin: 15px 0;
		padding-left: 10px;
		border-left: 4px solid #007aff;
	}

	.faq-vertical-list {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
	}

	.faq-item {
		background: #fff;
		border-radius: 8px;
		overflow: hidden;
		width: 97%;
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
	}

	.faq-question {
		padding: 15px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 16px;
		color: #333;
	}

	.faq-arrow {
		width: 16px;
		height: 16px;
		transition: transform 0.3s;
		background-repeat: no-repeat;
		background-position: center;
		position: relative;

		.uni {
			size: 12px;
			position: absolute;
			font-weight: bold;
			display: flex;
			justify-content: center;
			align-items: center;
		}

		&.active {
			transform: rotate(150deg);
		}
		.free-btn-bordernone{
		  background: none !important;
		  color: #007aff !important;
		}
		.free-btn-bordernone::after{
		  border: none;
		}
	}

	.faq-answer {
		padding: 0 15px 15px 15px;
		font-size: 14px;
		color: #666;
		line-height: 1.6;
		border-top: 1px solid #f0f0f0;
		background: #e6f0ff;
		margin-top: -5px;
	}
</style>