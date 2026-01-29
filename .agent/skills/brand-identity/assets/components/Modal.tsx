"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    description?: string;
    children: React.ReactNode;
    className?: string;
    showCloseButton?: boolean;
    closeOnOutsideClick?: boolean;
    closeOnEscape?: boolean;
}

/**
 * ZT Brand Modal Component
 * 
 * Accessible modal/dialog with backdrop blur, animations,
 * and keyboard navigation support.
 * 
 * @example
 * // Basic modal
 * const [isOpen, setIsOpen] = useState(false);
 * 
 * <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Modal Title">
 *   <p>Modal content here</p>
 * </Modal>
 * 
 * // With description
 * <Modal 
 *   isOpen={isOpen} 
 *   onClose={() => setIsOpen(false)}
 *   title="Confirm Action"
 *   description="Are you sure you want to continue?"
 * >
 *   <div className="flex gap-4">
 *     <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
 *     <Button>Confirm</Button>
 *   </div>
 * </Modal>
 */
export function Modal({
    isOpen,
    onClose,
    title,
    description,
    children,
    className,
    showCloseButton = true,
    closeOnOutsideClick = true,
    closeOnEscape = true,
}: ModalProps) {
    // Handle escape key
    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (closeOnEscape && e.key === "Escape") {
                onClose();
            }
        },
        [closeOnEscape, onClose]
    );

    // Add/remove event listeners
    useEffect(() => {
        if (isOpen) {
            document.addEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isOpen, handleKeyDown]);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100]">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={closeOnOutsideClick ? onClose : undefined}
                        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                        aria-hidden="true"
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby={title ? "modal-title" : undefined}
                            aria-describedby={description ? "modal-description" : undefined}
                            className={cn(
                                // Base styles
                                "relative w-full max-w-lg",
                                // Card styles from design tokens
                                "rounded-xl border border-border bg-card p-6",
                                // Shadow
                                "shadow-lg",
                                className
                            )}
                        >
                            {/* Close Button */}
                            {showCloseButton && (
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                                    aria-label="Close modal"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            )}

                            {/* Header */}
                            {(title || description) && (
                                <div className="mb-6">
                                    {title && (
                                        <h2
                                            id="modal-title"
                                            className="text-xl font-semibold text-foreground"
                                        >
                                            {title}
                                        </h2>
                                    )}
                                    {description && (
                                        <p
                                            id="modal-description"
                                            className="mt-2 text-sm text-muted-foreground"
                                        >
                                            {description}
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* Content */}
                            <div>{children}</div>
                        </motion.div>
                    </div>
                </div>
            )}
        </AnimatePresence>
    );
}

/**
 * Modal Footer - Standard footer layout for action buttons
 */
export function ModalFooter({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn("flex justify-end gap-3 mt-6 pt-4 border-t border-border", className)}
            {...props}
        />
    );
}
