import "./ContainerScroll.css";

export default function ContainerScroll({ titleComponent, children }) {
  return (
    <figure className="showcase-figure">
      <figcaption>{titleComponent}</figcaption>
      {children}
    </figure>
  );
}
