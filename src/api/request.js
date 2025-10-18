import axios from 'axios'; 

export const getWithToken = async (url) => {
  try {
    // 从localStorage获取保存的JWT Token
    const token = localStorage.getItem('jwt');
    
    // 检查Token是否存在
    if (!token) {
      throw new Error('未找到Token，请先登录');
    }
 
    
    // 发送GET请求 
    const response = await axios.create({ withCredentials: true // 关键：允许跨域携带Cookie
    }).get(url, {
      // 设置请求头，携带Token
      headers: {
        'Authorization': `Bearer ${token}`, // 标准Bearer Token格式
        'Content-Type': 'application/json'
      },
      timeout: 5000 // 5秒超时
    });
    // 返回接口数据
    return response.data;
  } catch (error) {
    // 统一错误处理
    if (error.response) {
      // 服务器返回错误（如401 Token无效）
      console.error('请求错误:', error.response.status, error.response.data);
      throw new Error(`请求失败: ${error.response.data.message || '服务器错误'}`);
    } else if (error.message === '未找到Token，请先登录') {
      // Token不存在的错误
      throw error;
    } else {
      // 其他错误（如网络错误）
      console.error('请求失败:', error.message);
      throw new Error('网络错误，请检查连接');
    }
  }
 };