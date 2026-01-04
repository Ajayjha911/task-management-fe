"use client";

export default function TaskModal({
    open,
    onClose,
    children,
}: {
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
}) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="w-full max-w-md rounded bg-white p-6 shadow-lg">
                {children}

                <button
                    onClick={onClose}
                    className="mt-4 text-sm text-gray-500 hover:underline"
                >
                    Close
                </button>
            </div>
        </div>
    );
}
