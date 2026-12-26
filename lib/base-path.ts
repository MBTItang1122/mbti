// GitHub Pages 项目站点部署在子路径下（如 /mbti/），
// 这里统一处理前缀，避免 public 资源与手写路由地址 404。
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const REPO_SLUG =
  process.env.NEXT_PUBLIC_REPO_SLUG ?? "MBTItang1122/mbti";

export function withBasePath(path: string): string {
  if (!BASE_PATH || !path.startsWith("/")) {
    return path;
  }
  // 避免重复前缀
  if (path.startsWith(`${BASE_PATH}/`)) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}
