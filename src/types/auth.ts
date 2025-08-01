// تایپ پاسخ از بک‌اند (همان LoginResponse قبلی)
export interface BackendAuthResponse {
  
  accessToken?: string;
  refreshToken?: string;
  refreshTokenExpirySeconds?: number;
  twoFactorToken?: string;
  requiresTwoFactor?: boolean;
  message?: string;
}


export interface AdminLoginResponseData {
    succeeded:boolean;
    requiresTwoFactor:boolean;
  accessToken?: string;
  refreshToken?: string;
  twoFactorToken?:string;
  message?: string; 
  
}

export enum LoginStep {
  EnterMobile = 0,
  Register=1,
  VerifyMobile = 2,
  EnterPassword = 3,
  SetPassword = 4,
  EnterResetPassWordToken = 5,
  SuccessLogin = 6,
}

export interface CustomerLoginResponse {
  succeeded: boolean
  nextStep: LoginStep
  message: string
  accessToken?: string
  refreshToken?: string
}