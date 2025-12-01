<template>
	<view class="upload-container">
		<view class="header">
			<image class="back-icon" src="/static/back.png" @click="goBack"></image>
			<text class="header-title">文件上传</text>
		</view>

		<view class="upload-form">
			<view class="form-group">
				<text class="label" style="font-size: 18px;">选择文件类型</text>
				<picker mode="selector" :range="documentTypes" range-key="label" @change="onTypeChange">
					<view class="picker">
						{{ selectedTypeLabel || "请选择文件类型" }}
					</view>
				</picker>
			</view>

			<view v-if="selectedType" class="form-group">
				<text class="label">选择文件</text>
				<view class="file-upload-area" @click="selectFile">
					<text v-if="!selectedFile">点击选择文件</text>
					<text v-else>{{ selectedFile.name }}</text>
				</view>
				<text class="help-text">支持格式：Excel、PPT、Word、Zip、PDF</text>
			</view>

			<view v-if="selectedFile && selectedType" class="form-group">
				<text class="label">文件名称</text>
				<input class="input" v-model="fileName" placeholder="请输入文件名称" />
			</view>

			<view v-if="selectedFile && selectedType" class="form-group">
				<text class="label">适用学期</text>
				<picker mode="selector" :range="termOptions" @change="onTermChange">
					<view class="picker">
						{{ selectedTerm || "请选择学期" }}
					</view>
				</picker>
			</view>

			<!-- 复习资料额外字段 -->
			<view v-if="selectedType === 'study' && selectedFile" class="form-group">
				<text class="label">科目</text>
				<input class="input" v-model="subject" placeholder="请输入科目名称" />
			</view>

			<view v-if="selectedType === 'study' && selectedFile" class="form-group">
				<text class="label">专业</text>
				<input class="input" v-model="major" placeholder="请输入专业名称" />
			</view>

			<!-- 各类表格和通知文件额外字段 -->
			<view v-if="(selectedType === 'form' || selectedType === 'notice') && selectedFile" class="form-group">
				<text class="label">来源</text>
				<input class="input" v-model="major" placeholder="请输入来源/单位" />
			</view>

			<button class="submit-btn" @click="uploadFile" :disabled="!canUpload" :class="{ disabled: !canUpload }">
				上传文件
			</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				documentTypes: [{
						label: '复习资料',
						value: 'study'
					},
					{
						label: '各类表格',
						value: 'form'
					},
					{
						label: '通知文件',
						value: 'notice'
					}
				],
				termOptions: [],
				selectedType: '',
				selectedTypeLabel: '',
				selectedTerm: '',
				selectedFile: null,
				fileName: '',
				subject: '', 
				major: '' 
			};
		},
		computed: {
			canUpload() {
				if (!this.selectedType || !this.selectedFile || !this.fileName || !this.selectedTerm) {
					return false;
				}

				if (this.selectedType === 'study') {
					return this.subject && this.major;
				}

				if (this.selectedType === 'form' || this.selectedType === 'notice') {
					return this.major;
				}

				return false;
			}
		},
		mounted() {
			this.generateTermOptions();
		},
		methods: {
			goBack() {
				uni.navigateBack({
					delta: 1
				});
			},

			generateTermOptions() {
				const currentDate = new Date();
				const currentYear = currentDate.getFullYear();
				const currentMonth = currentDate.getMonth() + 1; // getMonth() returns 0-11, so add 1 for 1-12

				// 清空现有选项
				this.termOptions = [];

				// 根据当前月份决定显示哪些学期选项
				if (currentMonth < 9) {
					// 1-8月：显示到上一年的春季学期
					// 当前年份的秋季学期不显示

					// 上一学年的秋季学期
					this.termOptions.push(`${currentYear - 1}-${currentYear}-1`);

					// 上一学年的春季学期
					this.termOptions.push(`${currentYear - 1}-${currentYear}-2`);

					// 继续往前推几年
					for (let i = 1; i < 5; i++) {
						// 春季学期
						this.termOptions.push(`${currentYear - 1 - i}-${currentYear - i}-2`);
						// 秋季学期
						this.termOptions.push(`${currentYear - 1 - i}-${currentYear - i}-1`);
					}

					// 默认选中当前年份的春季学期
					this.selectedTerm = `${currentYear}-${currentYear + 1}-2`;
				} else {
					// 9-12月：显示到当前年的秋季学期

					// 当前年份的秋季学期
					this.termOptions.push(`${currentYear}-${currentYear + 1}-1`);

					// 上一学年的春季学期
					this.termOptions.push(`${currentYear - 1}-${currentYear}-2`);

					// 上一学年的秋季学期
					this.termOptions.push(`${currentYear - 1}-${currentYear}-1`);



					// 继续往前推几年
					for (let i = 1; i < 5; i++) {
						// 春季学期
						this.termOptions.push(`${currentYear - 1 - i}-${currentYear - i}-2`);
						// 秋季学期
						this.termOptions.push(`${currentYear - 1 - i}-${currentYear - i}-1`);
					}

					// 默认选中当前年份的秋季学期
					this.selectedTerm = `${currentYear}-${currentYear + 1}-1`;
				}
			},

			onTypeChange(e) {
				const selectedIndex = e.detail.value;
				this.selectedType = this.documentTypes[selectedIndex].value;
				this.selectedTypeLabel = this.documentTypes[selectedIndex].label;

				// Reset form fields
				this.selectedFile = null;
				this.fileName = '';
				this.selectedTerm = '';
				this.subject = '';
				this.major = '';
			},

			onTermChange(e) {
				const selectedIndex = e.detail.value;
				this.selectedTerm = this.termOptions[selectedIndex];
			},

			selectFile() {
				// 在实际应用中，这里会调用文件选择API
				// 这里我们模拟文件选择
				//#ifdef H5
				const input = document.createElement('input');
				input.type = 'file';
				input.onchange = (event) => {
					const file = event.target.files[0];
					if (file) {
						if (this.isValidFileType(file)) {
							this.selectedFile = file;
							this.fileName = file.name.split('.')[0]; // 默认文件名不包含扩展名
						} else {
							uni.showToast({
								title: '不支持的文件类型',
								icon: 'none'
							});
						}
					}
				};
				input.click();
				//#endif

				// 微信小程序使用chooseMessageFile API
				//#ifdef MP-WEIXIN
				wx.chooseMessageFile({
					count: 1,
					type: 'file',
					success: (res) => {
						const file = res.tempFiles[0];
						if (file) {
							if (this.isValidFileType(file)) {
								this.selectedFile = file;
								this.fileName = file.name.split('.')[0];
							} else {
								uni.showToast({
									title: '不支持的文件类型',
									icon: 'none'
								});
							}
						}
					},
					fail: (err) => {
						console.error('File selection failed:', err);
						uni.showToast({
							title: '文件选择失败',
							icon: 'none'
						});
					}
				});
				//#endif

				// 其他平台使用uni.chooseFile API
				//#ifndef H5 || MP-WEIXIN
				uni.chooseFile({
					count: 1,
					type: 'file',
					success: (res) => {
						const file = res.tempFiles[0];
						if (file) {
							if (this.isValidFileType(file)) {
								this.selectedFile = file;
								this.fileName = file.name.split('.')[0];
							} else {
								uni.showToast({
									title: '不支持的文件类型',
									icon: 'none'
								});
							}
						}
					},
					fail: (err) => {
						console.error('File selection failed:', err);
						uni.showToast({
							title: '文件选择失败',
							icon: 'none'
						});
					}
				});
				//#endif
			},

			isValidFileType(file) {
				const allowedTypes = [
					'application/vnd.ms-excel',
					'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
					'application/vnd.ms-powerpoint',
					'application/vnd.openxmlformats-officedocument.presentationml.presentation',
					'application/msword',
					'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
					'application/zip',
					'application/x-zip-compressed',
					'application/pdf'
				];

				const allowedExtensions = ['xls', 'xlsx', 'ppt', 'pptx', 'doc', 'docx', 'zip', 'pdf'];

				// 检查 MIME 类型
				if (allowedTypes.includes(file.type)) {
					return true;
				}

				// 检查扩展名（以防 MIME 类型不可靠）
				const extension = file.name.split('.').pop().toLowerCase();
				return allowedExtensions.includes(extension);
			},

			uploadFile() {
				if (!this.canUpload) {
					uni.showToast({
						title: '请填写完整信息',
						icon: 'none'
					});
					return;
				}

				// 获取基础URL
				const app = getApp();
				const baseUrl = app.globalData.baseUrl || 'https://www.lemonscloud.cn'; // 需要在app.js中设置baseUrl

				//#ifdef MP-WEIXIN
				// 微信小程序使用uni.uploadFile
				uni.uploadFile({
					url: baseUrl + '/data/upload_document.php',
					filePath: this.selectedFile.path,
					name: 'file',
					formData: {
						'type': this.selectedType,
						'name': this.fileName,
						'term': this.selectedTerm,
						'subject': this.subject,
						'major': this.major
					},
					success: (res) => {
						let data;
						try {
							data = JSON.parse(res.data);
						} catch (e) {
							console.error('Failed to parse response data:', res.data);
							uni.showToast({
								title: '服务器响应解析失败',
								icon: 'none'
							});
							return;
						}

						if (data.success) {
							uni.showToast({
								title: '上传成功',
								icon: 'success'
							});

							// 重置表单
							this.selectedType = '';
							this.selectedTypeLabel = '';
							this.selectedTerm = '';
							this.selectedFile = null;
							this.fileName = '';
							this.subject = '';
							this.major = '';
						} else {
							uni.showToast({
								title: data.message || '上传失败',
								icon: 'none'
							});
						}
					},
					fail: (err) => {
						console.error('Upload failed:', err);
						uni.showToast({
							title: '网络错误，请重试',
							icon: 'none'
						});
					}
				});
				//#endif

				//#ifndef MP-WEIXIN
				// H5和其他平台使用FormData
				// 创建 FormData 对象
				const formData = new FormData();
				formData.append('file', this.selectedFile);
				formData.append('type', this.selectedType);
				formData.append('name', this.fileName);
				formData.append('term', this.selectedTerm);

				if (this.selectedType === 'study') {
					formData.append('subject', this.subject);
					formData.append('major', this.major);
				} else {
					formData.append('major', this.major);
				}

				// 发送请求到后端
				uni.request({
					url: baseUrl + '/data/upload_document.php',
					method: 'POST',
					data: formData,
					success: (res) => {
						if (res.data.success) {
							uni.showToast({
								title: '上传成功',
								icon: 'success'
							});

							// 重置表单
							this.selectedType = '';
							this.selectedTypeLabel = '';
							this.selectedTerm = '';
							this.selectedFile = null;
							this.fileName = '';
							this.subject = '';
							this.major = '';
						} else {
							uni.showToast({
								title: res.data.message || '上传失败',
								icon: 'none'
							});
						}
					},
					fail: (err) => {
						console.error('Upload failed:', err);
						uni.showToast({
							title: '网络错误，请重试',
							icon: 'none'
						});
					}
				});
				//#endif
			}
		}
	};
</script>

<style scoped>
	.upload-container {
		padding: 20px;
		margin-top: 10%;
	}

	.header {
		display: flex;
		align-items: center;
		margin-bottom: 20px;
		padding-bottom: 10px;
		border-bottom: 1px solid #eee;
	}

	.back-icon {
		width: 24px;
		height: 24px;
		margin-right: 10px;
	}

	.header-title {
		font-size: 18px;
		font-weight: bold;
	}

	.form-group {
		margin-bottom: 20px;
	}

	.label {
		display: block;
		margin-bottom: 20px;
		font-weight: bold;
	}

	.picker {
		padding: 12px;
		border: 1px solid #ddd;
		border-radius: 4px;
		background-color: #fff;
	}

	.file-upload-area {
		padding: 20px;
		border: 2px dashed #ccc;
		text-align: center;
		border-radius: 4px;
		background-color: #f9f9f9;
	}

	.file-upload-area:active {
		background-color: #eee;
	}

	.input {
		width: 100%;
		height: 150%;
		padding: 12px;
		border: 1px solid #ddd;
		border-radius: 4px;
		box-sizing: border-box;
	}

	.help-text {
		font-size: 12px;
		color: #999;
		margin-top: 5px;
		display: block;
	}

	.submit-btn {
		width: 100%;
		padding: 5px;
		background-color: #007aff;
		color: white;
		border: none;
		border-radius: 4px;
		font-size: 16px;
	}

	.submit-btn.disabled {
		background-color: #ccc;
		color: white;
	}
</style>