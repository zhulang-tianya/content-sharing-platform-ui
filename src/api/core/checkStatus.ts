import { message } from '@/utils/common/message'
import { useUserStoreWithOut } from '@/stores/modules/user'

export function checkStatus(status: number, msg: string): void {
  const userStore = useUserStoreWithOut()
  
  switch (status) {
    case 400:
      message.error(msg || '请求错误')
      break
    case 401:
      message.error(msg || '用户没有权限（令牌、用户名、密码错误）')
      userStore.logout()
      break
    case 403:
      message.error(msg || '用户得到授权，但是访问是被禁止的')
      break
    case 404:
      message.error(msg || '网络请求错误，未找到该资源')
      break
    case 405:
      message.error(msg || '网络请求错误，请求方法未允许')
      break
    case 408:
      message.error(msg || '网络请求超时')
      break
    case 500:
      message.error(msg || '服务器错误，请联系管理员')
      break
    case 501:
      message.error(msg || '网络未实现')
      break
    case 502:
      message.error(msg || '网络错误')
      break
    case 503:
      message.error(msg || '服务不可用，服务器暂时过载或维护')
      break
    case 504:
      message.error(msg || '网络超时')
      break
    case 505:
      message.error(msg || 'HTTP版本不受支持')
      break
    default:
      message.error(msg || '未知错误')
  }
}
