import { useAppState } from '../contexts/AppState.jsx';

export default function Toasts() {
  const { toasts, dismissToast, liveMessage } = useAppState();

  return (
    <>
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {liveMessage}
      </div>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="surface-card shadow-ambient px-5 py-4 flex items-center gap-4 pointer-events-auto min-w-72 max-w-md"
          >
            <p className="text-body-md flex-1">{t.message}</p>
            {t.action && (
              <button
                type="button"
                onClick={() => {
                  t.action.run();
                  dismissToast(t.id);
                }}
                className="label-overline text-on-surface hover:underline underline-offset-4"
              >
                {t.action.label}
              </button>
            )}
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              aria-label="Zamknij powiadomienie"
              className="material-symbols-outlined text-on-surface-variant hover:text-on-surface"
              style={{ fontSize: 18 }}
            >
              close
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
