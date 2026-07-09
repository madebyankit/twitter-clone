export default function ChatHeader({ senderName }: { senderName: string }) {
  return (
    <div className="bg-gray-600 p-4 text-white-700">
      <h1 className="text-xl font-medium">{senderName}</h1>
    </div>
  );
}
