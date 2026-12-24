import Button from "@/components/ui/Button";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { clearSession } from "@/lib/auth";
import { queryClient } from "@/lib/query-client";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LogoutModal({ isOpen, onClose }: LogoutModalProps) {
  const dialogBox = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const dialog = dialogBox.current;
    if (!dialog) return;

    const handleCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    dialog.addEventListener("cancel", handleCancel);

    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }

    return () => dialog.removeEventListener("cancel", handleCancel);
  }, [isOpen, onClose]);

  function logout() {
    clearSession();
    queryClient.clear(); // the next user must not see this user's cached data
    navigate("/login", { replace: true });
    onClose();
  }

  return (
    <dialog
      ref={dialogBox}
      aria-labelledby="logout-title"
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded p-0 backdrop:bg-black/50"
    >
      <div className="w-96 p-6">
        <h2 id="logout-title" className="mb-2 text-xl font-bold">Log out?</h2>
        <p className="mb-6 text-zinc-500">Are you sure you want to log out?</p>
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={logout}>
            Log out
          </Button>
        </div>
      </div>
    </dialog>
  );
}
