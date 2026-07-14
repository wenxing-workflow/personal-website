export default function Reveal({ children, className = "", as: Tag = "div", style, ...props }) {
  return (
    <Tag style={style} className={className} {...props}>
      {children}
    </Tag>
  );
}
