import { Toaster as SonnerToaster } from "sonner"

export const Toaster = () => (
  <SonnerToaster
    position="bottom-right"
    toastOptions={{
      classNames: {
        toast: "bg-card text-card-foreground border border-border shadow-md rounded-lg text-sm",
        title: "font-medium",
        description: "text-muted-foreground",
        error: "text-destructive border-destructive/30",
        success: "border-border",
        actionButton: "bg-primary text-primary-foreground",
        cancelButton: "bg-muted text-muted-foreground",
      },
    }}
  />
)
