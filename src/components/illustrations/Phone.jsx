// A phone drawn entirely in CSS. Everything inside scales with --w,
// so the same screen works at hero size and card size.
export default function Phone({ children, label, style }) {
  return (
    <div className="phone" role="img" aria-label={label} style={style}>
      <div className="phone-screen">
        <div className="phone-notch" />
        <div className="ui-statusbar" aria-hidden="true">
          <span>9:41</span>
          <span>● ● ▮</span>
        </div>
        <div aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
