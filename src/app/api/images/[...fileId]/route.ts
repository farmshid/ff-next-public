import { NextResponse } from 'next/server';

// آدرس Web API دات‌نت که فقط در سرور Next.js قابل دسترسه
const DOTNET_API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ;

export async function GET(
  request: Request,
  context: { params:Promise< { fileId: string[] }> } 
) {
  const fileIdPath =(await context.params).fileId.join('/');
 // const fileId =await params.fileId.join('/'); // تبدیل آرایه [folder, subfolder, filename.jpg] به یک رشته
 const { searchParams } = new URL(request.url);
  // پارامترهای w و h رو از درخواست کلاینت می‌گیریم
  const width = searchParams.get('w');
  const height = searchParams.get('h');
  const quality = searchParams.get('q'); // اگر در loader از q هم استفاده میکنید

  let queryParams = '';
  if (width) queryParams += `w=${width}&`;
  if (height) queryParams += `h=${height}&`;
  if (quality) queryParams += `q=${quality}&`;

  // حذف & اضافی آخر
  if (queryParams.endsWith('&')) {
    queryParams = queryParams.slice(0, -1);
  }

  try {
    // ارسال درخواست به بک‌اند دات‌نت از طریق authenticatedFetch (اگر لازم بود)
    // برای دریافت عکس معمولا احراز هویت لازم نیست، مگر اینکه عکس خصوصی باشه.
    // اگر عکس عمومی است، authenticatedFetch لازم نیست و میتونید از fetch معمولی استفاده کنید.
    // اما برای یکپارچگی بهتره از همون استفاده کنیم.
 if (!DOTNET_API_BASE_URL) {
      console.error("BACKEND_BASE_URL is not defined in environment variables.");
      return new NextResponse("Server configuration error: Backend URL missing.", { status: 500 });
    }
    const backendUrl = `${DOTNET_API_BASE_URL}/files/${fileIdPath}${queryParams ? `?${queryParams}` : ''}`;
    
    // در اینجا نیازی به احراز هویت نیست، چون Endpoint GET فایل در دات‌نت [AllowAnonymous] است.
    // اگر فایل‌های شما خصوصی هستند، باید از authenticatedFetch استفاده کنید.
    const imageResponse = await fetch(backendUrl); 

    if (!imageResponse.ok) {
      console.error(`Failed to fetch image from backend: ${imageResponse.status} ${imageResponse.statusText}`,imageResponse);
      return new NextResponse(null, { status: imageResponse.status, statusText: imageResponse.statusText });
    }

    // هدرها را از بک‌اند کپی می‌کنیم، خصوصا Content-Type و Cache-Control و Vary
    const headers = new Headers(imageResponse.headers);
    // میتونید هدرهای خاصی رو اضافه یا حذف کنید
    // headers.set('Cache-Control', 'public, max-age=31536000'); // اگر بک‌اند تنظیم نمیکنه
    // headers.set('Vary', 'Accept'); // اگر بک‌اند تنظیم نمیکنه

    return new NextResponse(imageResponse.body, { status: imageResponse.status, headers: headers });

  } catch (error:unknown) {
    console.error("Error fetching image:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
 
}