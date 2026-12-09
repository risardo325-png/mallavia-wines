import { Link } from "react-router-dom";
import { usePageTransition } from "../layout/PageTransition.jsx";

// Link que navega con fundido en vez de corte seco.
export default function TransitionLink({ to, children, ...props }) {
  const { fadeTo } = usePageTransition();

  const onClick = (e) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    e.preventDefault();
    fadeTo(to);
  };

  return (
    <Link to={to} onClick={onClick} {...props}>
      {children}
    </Link>
  );
}
