export enum ApiResultStatusCode {
  Success = 200,
  NoContent=204,
  BadRequest = 400, // مثلاً برای خطاهای اعتبارسنجی
  Unauthorized = 401,
  Forbidden = 403,
  NotFound = 404,
  Conflict=409,
  ServerError=500
  // ... سایر وضعیت‌هایی که در بک‌اند تعریف کرده‌اید
}

/**
 * تایپ عمومی برای پاسخ‌های API.
 * این مستقیماً map می‌شود به public record ApiResult<TResult> در C#.
 */
export interface ApiResult<TResult> {
  isSuccess: boolean; // در C# IsSuccess به isSuccess تبدیل می‌شود (camelCase)
  message?: string;
  statusCode: ApiResultStatusCode;
  data?: TResult; // اینجا TResult تایپ جنریک است
}

/**
 * تایپ خاص برای خطاهای اعتبارسنجی مدل.
 * معادل Dictionary<string, string[]> در C#.
 * کلید (string) نام فیلد (مثلاً "password") و مقدار (string[]) لیستی از خطاهای اون فیلد است.
 */
export type ValidationErrorResult = Record<string, string[]>;

// تعریف نوع خطای API
export interface ApiError {
  message: string;
  statusCode?: number;
  details?: any;
}

// تعریف کلاس برای مدیریت خطاها
export class ApiException extends Error {
  statusCode: number;
  details?: any;

  constructor(message: string, statusCode: number = 500, details?: any) {
    super(message);
    this.name = "ApiException";
    this.statusCode = statusCode;
    this.details = details;
  }
}



