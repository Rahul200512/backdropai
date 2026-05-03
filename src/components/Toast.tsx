type Props = {
  kind: "error" | "warning" | "success";
  message: string;
};

const ICONS = {
  error: "⛔",
  warning: "⚠️",
  success: "✅",
};

const CLASS_MAP = {
  error: "toast",
  warning: "toast toastWarning",
  success: "toast toastSuccess",
};

const Toast = ({ kind, message }: Props) => {
  return (
    <div className={CLASS_MAP[kind]} role="status" aria-live="polite">
      <span aria-hidden>{ICONS[kind]}</span>
      <span>{message}</span>
    </div>
  );
};

export default Toast;
