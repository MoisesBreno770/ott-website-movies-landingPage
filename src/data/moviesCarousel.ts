const imagesAction = import.meta.glob('/src/assets/images/images-movies-categories-caroulsel/action/**/*.{jpg,jpeg,png,gif}', { eager: true });
const imagesAdventure = import.meta.glob('/src/assets/images/images-movies-categories-caroulsel/adventure/**/*.{jpg,jpeg,png,gif}', { eager: true });
const imagesComedy = import.meta.glob('/src/assets/images/images-movies-categories-caroulsel/comedy/**/*.{jpg,jpeg,png,gif}', { eager: true });
const imagesDrama = import.meta.glob('/src/assets/images/images-movies-categories-caroulsel/drama/**/*.{jpg,jpeg,png,gif}', { eager: true });
const imagesHorror = import.meta.glob('/src/assets/images/images-movies-categories-caroulsel/horror/**/*.{jpg,jpeg,png,gif}', { eager: true });

export const getImages = (images: Record<string, any>) => Object.values(images).map((module: any) => module.default);

export const imagesActionPaths = getImages(imagesAction);
export const imagesAdventurePaths = getImages(imagesAdventure);
export const imagesComedyPaths = getImages(imagesComedy);
export const imagesDramaPaths = getImages(imagesDrama);
export const imagesHorrorPaths = getImages(imagesHorror);
