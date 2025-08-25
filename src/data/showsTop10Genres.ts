const imagesAction = import.meta.glob('/src/assets/images/images-popular-top10-genres/actionShows/**/*.{jpg,jpeg,png,gif}', { eager: true });
const imagesAdventure = import.meta.glob('/src/assets/images/images-popular-top10-genres/adventure/**/*.{jpg,jpeg,png,gif}', { eager: true });
const imagesComedy = import.meta.glob('/src/assets/images/images-popular-top10-genres/comedy/**/*.{jpg,jpeg,png,gif}', { eager: true });
const imagesDrama = import.meta.glob('/src/assets/images/images-popular-top10-genres/drama/**/*.{jpg,jpeg,png,gif}', { eager: true });
const imagesHorror = import.meta.glob('/src/assets/images/images-popular-top10-genres/horror/**/*.{jpg,jpeg,png,gif}', { eager: true });

export const getImages = (images: Record<string, any>) => Object.values(images).map((module: any) => module.default);

export const imagesActionPaths = getImages(imagesAction);
export const imagesAdventurePaths = getImages(imagesAdventure);
export const imagesComedyPaths = getImages(imagesComedy);
export const imagesDramaPaths = getImages(imagesDrama);
export const imagesHorrorPaths = getImages(imagesHorror);

export const popularTop10GenresShowsItems = [
    { category: 'Action', images: imagesActionPaths },
    { category: 'Adventure', images: imagesAdventurePaths },
    { category: 'Comedy', images: imagesComedyPaths },
    { category: 'Drama', images: imagesDramaPaths },
    { category: 'Drama', images: imagesDramaPaths },
];