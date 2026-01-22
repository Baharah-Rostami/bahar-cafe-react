export default function MenuItems() {
  const items = [
    {
      text: "Home",
      url: "#"
    },
      {
      text: "Products",
      url: "#"
    },  {
      text: "About",
      url: "#"
    },
      {
      text: "Contact",
      url: "#"
    },
  ];

  return (
    <ul className="menu-links">
      {items.map(({ text, url }, index) => {
        return (
          <li key={index}>
            <a href={url}>{text}</a>
          </li>
        );
      })}
    </ul>
  );
}
