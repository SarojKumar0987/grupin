import React, { useEffect, useRef } from 'react';

interface CustomPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: () => void;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  showCloseButton?: boolean;
  isFullscreen?: boolean;
  showSaveButton?: boolean;
  showCancelButton?: boolean;
  className?: string;
  textCenter?: boolean;
  isForm?: boolean;
}

const CustomPopup: React.FC<CustomPopupProps> = ({
  isOpen,
  onClose,
  onSave,
  title = 'Modal Title',
  description,
  children,
  showCloseButton = true,
  isFullscreen = false,
  showSaveButton = true,
  showCancelButton = true,
  textCenter = false,
  className = 'max-w-[700px] m-4',
  isForm = false,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const contentClasses = isFullscreen
    ? 'w-full h-full'
    : 'relative w-full rounded-3xl bg-white dark:bg-gray-900';

  const Container = isForm ? 'form' : 'div';

  return (
    <div className="fixed inset-0 z-99999 flex items-center justify-center overflow-y-auto">
      {!isFullscreen && (
        <div
          className="fixed inset-0 bg-gray-400/50 backdrop-blur-[32px]"
          onClick={onClose}
        />
      )}
      <div
        ref={modalRef}
        className={`${contentClasses} ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {showCloseButton && (
          <button
            onClick={onClose}
            className="absolute right-3 top-3 z-999 flex h-9.5 w-9.5 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white sm:right-6 sm:top-6 sm:h-11 sm:w-11"
          >
            ✕
          </button>
        )}
        <div className="no-scrollbar w-full overflow-y-auto rounded-3xl p-4 lg:p-11">
          {title && (
            <div className="mb-6 px-2 pr-14">
              <h4
                className={
                  textCenter
                    ? 'text-2xl text-center font-semibold text-gray-800 dark:text-white/90'
                    : 'text-2xl font-semibold text-gray-800 dark:text-white/90'
                }
              >
                {title}
              </h4>
              {description && (
                <p
                  className={
                    textCenter
                      ? 'mt-1 text-sm text-gray-500 dark:text-gray-400 text-center'
                      : 'mt-1 text-sm text-gray-500 dark:text-gray-400'
                  }
                >
                  {description}
                </p>
              )}
            </div>
          )}

          <Container className="flex flex-col max-h-[70vh] custom-scrollbar overflow-y-auto px-2">
            {children}

            {(showCancelButton || showSaveButton) && (
              <div className="mt-6 flex items-center gap-3 px-2 lg:justify-end">
                {showCancelButton && (
                  <button
                    type="button"
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    onClick={onClose}
                  >
                    Close
                  </button>
                )}
                {showSaveButton && (
                  <button
                    type="button"
                    className="rounded-lg bg-primary px-4 py-2 text-sm text-white hover:bg-primary-dark"
                    onClick={onSave}
                  >
                    Save Changes
                  </button>
                )}
              </div>
            )}
          </Container>
        </div>
      </div>
    </div>
  );
};

export default CustomPopup;
