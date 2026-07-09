import type { BaseModal } from "@/types/Modal";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function LogoutModal({ isOpen, onClose }: BaseModal) {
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
    localStorage.clear();
    navigate("/login", { replace: true });
    onClose();
  }

  return (
    <dialog
      ref={dialogBox}
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded p-0 backdrop:bg-black/50"
    >
      <div className="w-96 p-6">
        <h2 className="mb-2 text-xl font-bold">Log out?</h2>
        <p className="mb-6 text-gray-500">Are you sure you want to log out?</p>
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="rounded border px-4 py-2">
            Cancel
          </button>
          <button
            onClick={logout}
            className="rounded bg-red-500 px-4 py-2 text-white"
          >
            Logout
          </button>
        </div>
      </div>
    </dialog>
  );
}
