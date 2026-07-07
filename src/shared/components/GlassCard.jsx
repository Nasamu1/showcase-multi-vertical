/** Glassmorphism card primitive shared by every vertical. */
export default function GlassCard({ children, className = "", as: Tag = "div", ...rest }) {
  return (
    <Tag className={`glass ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
