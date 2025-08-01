// components/ErrorMessage.tsx

export default function ErrorMessage({
  title = "خطایی رخ داده است",
  message = "در دریافت اطلاعات مشکلی پیش آمده است. لطفاً بعداً دوباره تلاش کنید.",
}: {
  title?: string;
  message?: string;
}) {
  return (
    <div className="border border-red-300 bg-red-50 text-red-800 rounded-xl p-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm">{message}</p>
    </div>
  );
}
