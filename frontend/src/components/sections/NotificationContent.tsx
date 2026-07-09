import type { NotificationContent } from "@/types/Notification";

export default function NotificationContent({
  text,
  img,
}: NotificationContent) {
  return (
    <div className="flex flex-row items-center pb-2 pr-2">
      <div className="px-4 pb-3 grow">
        <p className="text-sm text-gray-300 leading-relaxed">{text}</p>
      </div>
      {img && (
        <div className="bg-gray-50 border-y border-gray-100 cursor-pointer overflow-hidden">
          <img
            className="w-12 h-12 object-cover hover:scale-[1.01] transition-transform duration-200"
            src={img}
            alt="Post attachment media preview"
          />
        </div>
      )}
    </div>
  );
}
