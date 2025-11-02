/**
 * 用户信息接口（与本地存储的 userInfo 字段完全匹配）
 */
export interface User {
  id: string;             // 用户ID（示例："1"）
  img: string;            // 头像路径（示例："img.png"）
  name: string;           // 用户名（示例："www"）
  password: string;       // 密码（示例："123456"）
  gender: string;         // 性别（示例："0"）
  birthday: string;       // 生日（时间字符串，示例："2025-10-10T16:00:00.000+00:00"）
  address: string;        // 地址（示例："福建"）
  email: string | null;   // 邮箱（可为 null）
  phone: number;          // 手机号（示例：13067177570）
  wechat: string | null;  // 微信号（可为 null）
  recentLogin: string | null; // 最近登录时间（可为 null）
}

/**
 * 从 localStorage 中获取 userInfo 对象（严格校验字段类型）
 * @returns {User | null} 成功返回 UserInfo 对象，失败返回 null
 */
export function getUserInfoFromStorage(): User | null {
  try {
    // 环境兼容性检查
    if (typeof window === 'undefined' || !window.localStorage) {
      console.warn('当前环境不支持 localStorage');
      return null;
    }

    // 获取存储的字符串
    const userInfoStr = window.localStorage.getItem('userInfo');
    if (!userInfoStr) {
      console.log('localStorage 中未找到 userInfo');
      return null;
    }

    // 解析 JSON 并校验类型
    const parsedData: unknown = JSON.parse(userInfoStr);
    if (
      typeof parsedData === 'object' &&
      parsedData !== null &&
      'id' in parsedData && typeof (parsedData as any).id === 'string' &&
      'img' in parsedData && typeof (parsedData as any).img === 'string' &&
      'name' in parsedData && typeof (parsedData as any).name === 'string' &&
      'password' in parsedData && typeof (parsedData as any).password === 'string' &&
      'gender' in parsedData && typeof (parsedData as any).gender === 'string' &&
      'birthday' in parsedData && typeof (parsedData as any).birthday === 'string' &&
      'address' in parsedData && typeof (parsedData as any).address === 'string' &&
      ('email' in parsedData && ((typeof (parsedData as any).email === 'string') || (parsedData as any).email === null)) &&
      'phone' in parsedData && typeof (parsedData as any).phone === 'number' &&
      ('wechat' in parsedData && ((typeof (parsedData as any).wechat === 'string') || (parsedData as any).wechat === null)) &&
      ('recentLogin' in parsedData && ((typeof (parsedData as any).recentLogin === 'string') || (parsedData as any).recentLogin === null))
    ) {
      return parsedData as User;
    } else {
      console.error('userInfo 格式错误，字段类型或结构不匹配');
      return null;
    }

  } catch (error) {
    console.error('获取 userInfo 失败（JSON 解析或类型校验错误）：', error);
    return null;
  }
}