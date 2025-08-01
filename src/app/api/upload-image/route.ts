// app/api/upload-image/route.ts



import { authenticatedFetchUnified } from "@/lib/api-client";
import { ApiResultStatusCode } from "@/types/api";

import { NextResponse } from "next/server";




export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const fileName = (formData.get("fileName") as string) || file.name;
    const folder =
      (formData.get("folder") as string) || "symbol-categories-icons"; 

    if (!file) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

     // ساخت FormData جدید برای ارسال به Web API دات‌نت
     const dotnetFormData = new FormData();
     dotnetFormData.append("file", file); // فایل اصلی
     dotnetFormData.append("fileName", fileName); // نام فایل
     dotnetFormData.append("folder", folder);     // پوشه
 
    // ارسال درخواست به Web API دات‌نت با استفاده از authenticatedFetch
    const uploadResponse = await authenticatedFetchUnified(
      `/files/upload`,null,
      {
        method: "POST",
        body: dotnetFormData, // ارسال FormData
        // authenticatedFetch خودش هدر "Authorization" رو اضافه می‌کنه
        // نیازی به تنظیم Content-Type: multipart/form-data نیست، چون FormData خودش هندلش می‌کنه.
      }
    );
    if (!uploadResponse)
      return NextResponse.json(
        { error:  "Failed to upload image to backend." },
        { status:ApiResultStatusCode.ServerError }
      );
    
    if ( !uploadResponse.ok) {
      // اگر Web API خطایی برگرداند، آن را به فرانت‌اند منتقل می‌کنیم
      const errorData = await uploadResponse.json();
      console.error("DotNet API upload failed:", errorData);
      return NextResponse.json(
        { error: errorData.message || "Failed to upload image to backend." },
        { status: uploadResponse.status }
      );
    }

    const uploadResult = await uploadResponse.json();
    
    // Web API شما FileUploadResult را برمی‌گرداند که شامل fileId و url است
    return NextResponse.json({
      url: uploadResult.data.url,
      fileId: uploadResult.data.fileId,
    });
  } catch (error) {
    console.error("Image upload failed:", error);
    return NextResponse.json(
      { error: "Image upload failed due to an internal server error." },
      { status: 500 }
    );
  }

}
