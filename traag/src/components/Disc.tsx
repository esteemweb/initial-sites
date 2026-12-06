import s from "./disc.module.css";

/**
 * A record that slides out of its sleeve when the card it sits in is
 * hovered or focused, and turns at 33⅓ rpm while it is out. Decoration
 * only: the card around it is the link.
 */
export default function Disc() {
  return (
    <span className={s.disc} aria-hidden="true">
      <span className={s.vinyl}>
        <span className={s.label}>traag</span>
      </span>
    </span>
  );
}
