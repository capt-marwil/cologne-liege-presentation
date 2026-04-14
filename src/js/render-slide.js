export function renderSlideInto(root, template, slide) {
  if (slide.layout === "duo_intro") {
    root.replaceChildren(renderDuoIntroSlide(slide));
    return;
  }

  if (slide.layout === "map_drive") {
    root.replaceChildren(renderMapDriveSlide(slide));
    return;
  }

  if (slide.layout === "confused_portrait") {
    root.replaceChildren(renderConfusedPortraitSlide(slide));
    return;
  }

  if (slide.layout === "sequence_gallery") {
    root.replaceChildren(renderSequenceGallerySlide(slide));
    return;
  }

  if (slide.layout === "stacked_collage") {
    root.replaceChildren(renderStackedCollageSlide(slide));
    return;
  }

  if (slide.layout === "farewell_hero") {
    root.replaceChildren(renderFarewellHeroSlide(slide));
    return;
  }

  const fragment = template.content.cloneNode(true);

  fragment.querySelector(".slide-kicker").textContent = slide.kicker;
  fragment.querySelector(".slide-title").textContent = slide.title;
  fragment.querySelector(".slide-lead").textContent = slide.lead;

  const bodyRoot = fragment.querySelector(".slide-body");
  slide.body.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    bodyRoot.appendChild(p);
  });

  const image = fragment.querySelector(".slide-image");
  const placeholder = fragment.querySelector(".media-placeholder");

  if (slide.image) {
    image.src = slide.image;
    image.alt = slide.title;
    image.classList.add("is-visible");
    placeholder.classList.add("is-hidden");
  }

  root.replaceChildren(fragment);
}

function renderDuoIntroSlide(slide) {
  const article = document.createElement("article");
  article.className = "slide slide-duo-intro";

  const stage = document.createElement("div");
  stage.className = "duo-stage";

  const title = document.createElement("h2");
  title.className = "duo-title";
  title.textContent = slide.title;
  stage.appendChild(title);

  const leftFigure = createDuoFigure(
    slide.characters?.left?.image,
    slide.characters?.left?.alt || "Helma",
    "left"
  );
  const rightFigure = createDuoFigure(
    slide.characters?.right?.image,
    slide.characters?.right?.alt || "Marcus",
    "right"
  );

  stage.appendChild(leftFigure);
  stage.appendChild(rightFigure);

  const greeting = document.createElement("p");
  greeting.className = "duo-greeting";
  greeting.textContent = slide.closing_line || "";
  stage.appendChild(greeting);

  article.appendChild(stage);
  return article;
}

function createDuoFigure(imagePath, alt, side) {
  const figure = document.createElement("div");
  figure.className = `duo-figure duo-figure-${side}`;

  const image = document.createElement("img");
  image.className = "duo-figure-image";
  image.src = imagePath || "";
  image.alt = alt;

  figure.appendChild(image);
  return figure;
}

function renderMapDriveSlide(slide) {
  const article = document.createElement("article");
  article.className = "slide slide-map-drive";

  const stage = document.createElement("div");
  stage.className = "map-drive-stage";

  const background = document.createElement("img");
  background.className = "map-drive-background";
  background.src = slide.image || "";
  background.alt = slide.title || "Carte";
  stage.appendChild(background);

  const car = document.createElement("img");
  car.className = "map-drive-car";
  car.src = slide.overlay?.image || "";
  car.alt = slide.overlay?.alt || "Voiture";
  stage.appendChild(car);

  const caption = document.createElement("p");
  caption.className = "map-drive-caption";
  caption.textContent = slide.closing_line || "";
  stage.appendChild(caption);

  article.appendChild(stage);
  return article;
}

function renderConfusedPortraitSlide(slide) {
  const article = document.createElement("article");
  article.className = "slide slide-confused-portrait";

  const copy = document.createElement("div");
  copy.className = "confused-copy";

  const title = document.createElement("h2");
  title.className = "confused-title";
  title.textContent = slide.title || "";
  copy.appendChild(title);

  const body = document.createElement("div");
  body.className = "confused-body";
  slide.body.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    body.appendChild(p);
  });
  copy.appendChild(body);

  const visual = document.createElement("div");
  visual.className = "confused-visual";

  const image = document.createElement("img");
  image.className = "confused-image";
  image.src = slide.image || "";
  image.alt = slide.title || "Marcus";
  visual.appendChild(image);

  const punctuation = document.createElement("div");
  punctuation.className = "confused-marks";

  const marks = slide.overlay?.marks || ["?", "?", "?"];
  marks.forEach((mark, index) => {
    const span = document.createElement("span");
    span.className = `confused-mark confused-mark-${index + 1}`;
    span.textContent = mark;
    punctuation.appendChild(span);
  });

  visual.appendChild(punctuation);

  article.appendChild(copy);
  article.appendChild(visual);
  return article;
}

function renderSequenceGallerySlide(slide) {
  const article = document.createElement("article");
  article.className = "slide slide-sequence-gallery";

  const copy = document.createElement("div");
  copy.className = "sequence-copy";

  const title = document.createElement("h2");
  title.className = "sequence-title";
  title.textContent = slide.title || "";
  copy.appendChild(title);

  const body = document.createElement("div");
  body.className = "sequence-body";
  slide.body.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    body.appendChild(p);
  });
  copy.appendChild(body);

  const gallery = document.createElement("div");
  gallery.className = "sequence-gallery";

  (slide.sequence || []).forEach((entry, index) => {
    const frame = document.createElement("figure");
    frame.className = `sequence-frame sequence-frame-${index + 1}`;

    const image = document.createElement("img");
    image.className = "sequence-image";
    image.src = entry.image || "";
    image.alt = entry.alt || slide.title || "";

    frame.appendChild(image);

    if (entry.characters?.left) {
      frame.appendChild(
        createSequenceCharacter(entry.characters.left, "left")
      );
    }

    if (entry.characters?.right) {
      frame.appendChild(
        createSequenceCharacter(entry.characters.right, "right")
      );
    }

    gallery.appendChild(frame);
  });

  article.appendChild(copy);
  article.appendChild(gallery);
  return article;
}

function createSequenceCharacter(character, side) {
  const wrapper = document.createElement("div");
  wrapper.className = `sequence-character sequence-character-${side}`;

  const image = document.createElement("img");
  image.className = "sequence-character-image";
  image.src = character.image || "";
  image.alt = character.alt || side;

  wrapper.appendChild(image);
  return wrapper;
}

function renderStackedCollageSlide(slide) {
  const article = document.createElement("article");
  article.className = "slide slide-stacked-collage";

  const collage = document.createElement("div");
  collage.className = "stacked-collage";

  (slide.sequence || []).forEach((entry, index) => {
    const frame = document.createElement("figure");
    frame.className = `stacked-frame stacked-frame-${index + 1}`;

    const image = document.createElement("img");
    image.className = "stacked-image";
    image.src = entry.image || "";
    image.alt = entry.alt || slide.title || "";

    frame.appendChild(image);
    collage.appendChild(frame);
  });

  const copy = document.createElement("div");
  copy.className = "stacked-copy";

  const title = document.createElement("h2");
  title.className = "stacked-title";
  title.textContent = slide.title || "";
  copy.appendChild(title);

  const body = document.createElement("div");
  body.className = "stacked-body";
  slide.body.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    body.appendChild(p);
  });
  copy.appendChild(body);

  article.appendChild(collage);
  article.appendChild(copy);
  return article;
}

function renderFarewellHeroSlide(slide) {
  const article = document.createElement("article");
  article.className = "slide slide-farewell-hero";

  const stage = document.createElement("div");
  stage.className = "farewell-stage";

  const image = document.createElement("img");
  image.className = "farewell-image";
  image.src = slide.image || "";
  image.alt = slide.title || "Au revoir";
  stage.appendChild(image);

  const overlay = document.createElement("div");
  overlay.className = "farewell-overlay";

  const text = document.createElement("p");
  text.className = "farewell-text";
  text.textContent = slide.closing_line || slide.body?.join(" ") || "";
  overlay.appendChild(text);

  stage.appendChild(overlay);
  article.appendChild(stage);
  return article;
}
