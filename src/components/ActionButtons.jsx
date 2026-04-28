function ActionButtons({ actions }) {
  return (
    <div className="button-row">
      {actions.map((action) => (
        <a
          key={action.label}
          className={action.variant === "primary" ? "button" : "button-secondary"}
          href={action.href}
          {...(action.external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {action.label}
        </a>
      ))}
    </div>
  );
}

export default ActionButtons;
