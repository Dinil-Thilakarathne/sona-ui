"use client";

import { ToastProvider, useToast } from "@/registry/sonaui/toast/toast";

const buttonClass =
  "min-h-10 rounded-lg border border-border bg-secondary px-4 text-secondary-foreground text-sm hover:cursor-pointer hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function Actions() {
  const toast = useToast();

  const archive = () => {
    const id = toast.add({
      title: "Conversation archived",
      description: "Maya Chen · Reviewing the motion pass",
      actionProps: {
        children: "Undo",
        onClick: () => {
          toast.close(id);
          toast.add({ title: "Conversation restored", type: "success" });
        },
      },
    });
  };

  const exportReport = () => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 1800)), {
      loading: "Exporting report…",
      success: { title: "Report ready", description: "march-revenue.pdf" },
      error: "The export failed",
    });
  };

  return (
    <div className="flex flex-wrap justify-center gap-2">
      <button type="button" className={buttonClass} onClick={archive}>
        Archive
      </button>
      <button type="button" className={buttonClass} onClick={exportReport}>
        Export report
      </button>
    </div>
  );
}

export default function ToastDemo({
  timeout,
  limit,
}: {
  timeout?: number;
  limit?: number;
}) {
  return (
    <ToastProvider timeout={timeout} limit={limit}>
      <Actions />
    </ToastProvider>
  );
}
