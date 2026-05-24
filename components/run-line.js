document.addEventListener("DOMContentLoaded", () => {
  const marqueeContent = document.getElementById("marquee__content-1");
  const textTemplate = document.getElementById("marquee-text-item");
  const dividerTemplate = document.getElementById("marquee-divider-item");

  const marqueeContent2 = document.getElementById("marquee__content-2");
  const textTemplate2 = document.getElementById("marquee-2-text-item");
  const dividerTemplate2 = document.getElementById("marquee-2-divider-item");

  const items = [
    {
      type: "text",
      content: "Дело помощи утопающим — дело рук самих утопающих!",
    },
    { type: "divider", content: "images/__point.svg" },
    {
      type: "text",
      content: "Шахматы двигают вперед не только культуру, но и экономику!",
    },
    { type: "divider", content: "images/__point.svg" },
    { type: "text", content: "Лед тронулся, господа присяжные заседатели!" },
    { type: "divider", content: "images/__point.svg" },
  ];

  const repeatedItems = [
    ...items,
    ...items,
    ...items,
    ...items,
    ...items,
    ...items,
    ...items,
    ...items,
  ];

  repeatedItems.forEach((item) => {
    let el1;
    let el2;
    if (item.type === "text") {
      const clone = textTemplate.content.cloneNode(true);
      clone.querySelector("span").textContent = item.content;
      const clone2 = textTemplate2.content.cloneNode(true);
      clone2.querySelector("span").textContent = item.content;
      el1 = clone;
      el2 = clone2;
    } else if (item.type === "divider") {
      const clone1 = dividerTemplate.content.cloneNode(true);
      const clone2 = dividerTemplate2.content.cloneNode(true);
      el1 = clone1;
      el2 = clone2;
    }
    marqueeContent.appendChild(el1);
    marqueeContent2.appendChild(el2);
  });
});
