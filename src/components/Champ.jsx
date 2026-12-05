import { useId } from "react";

export default function Champ({ label, ...proprietes }) {
  const id = useId();
  return (
    <div className="champ">
      <label htmlFor={id}>{label}</label>
      <input id={id} {...proprietes} />
    </div>
  );
}