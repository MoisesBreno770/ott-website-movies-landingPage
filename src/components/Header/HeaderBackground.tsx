import React, { useEffect, useState } from "react";

interface HeaderBackgroundProps {
  parentHeight: number;
}

export const HeaderBackground: React.FC<HeaderBackgroundProps> = ({ parentHeight }) => {
  const [images1, setImages1] = useState<string[]>([]);
  const [images2, setImages2] = useState<string[]>([]);
  const [images3, setImages3] = useState<string[]>([]);
  const [images4, setImages4] = useState<string[]>([]);

  const [visibleImages, setVisibleImages] = useState<number>(3);

  const [isWideScreen, setIsWideScreen] = useState(window.innerWidth > 600);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setVisibleImages(9);
      } else if (window.innerWidth >= 768) {
        setVisibleImages(6);
      } else if (window.innerWidth >= 640) {
        setVisibleImages(6);
      } else {
        setVisibleImages(3);
      }
    };

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const imageModules1 = import.meta.glob('/src/assets/images/images-bgHeader1/*.{jpg,jpeg,png,svg}');
    const imagePaths1 = Object.keys(imageModules1).map((path) =>
      imageModules1[path]().then((mod: any) => mod.default)
    );

    const imageModules2 = import.meta.glob('/src/assets/images/images-bgHeader2/*.{jpg,jpeg,png,svg}');
    const imagePaths2 = Object.keys(imageModules2).map((path) =>
      imageModules2[path]().then((mod: any) => mod.default)
    );

    const imageModules3 = import.meta.glob('/src/assets/images/images-bgHeader3/*.{jpg,jpeg,png,svg}');
    const imagePaths3 = Object.keys(imageModules3).map((path) =>
      imageModules3[path]().then((mod: any) => mod.default)
    );

    const imageModules4 = import.meta.glob('/src/assets/images/images-bgHeader4/*.{jpg,jpeg,png,svg}');
    const imagePaths4 = Object.keys(imageModules4).map((path) =>
      imageModules4[path]().then((mod: any) => mod.default)
    );

    Promise.all([...imagePaths1, ...imagePaths2, ...imagePaths3, ...imagePaths4]).then((paths) => {
      setImages1(paths.slice(0, imagePaths1.length));
      setImages2(paths.slice(imagePaths1.length, imagePaths1.length + imagePaths2.length));
      setImages3(paths.slice(imagePaths1.length + imagePaths2.length, imagePaths1.length + imagePaths2.length + imagePaths3.length));
      setImages4(paths.slice(imagePaths1.length + imagePaths2.length + imagePaths3.length));
    });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsWideScreen(window.innerWidth > 600);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div style={{ height: `${parentHeight}px` }} className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="flex flex-col justify-between space-y-5">
        <div className="grid grid-cols-3 sm:grid-cols-6 xl:grid-cols-9 sm:gap-5 gap-2 opacity-20">
          {images1.slice(0, visibleImages).map((src, index) => (
            <img key={`img1-${index}`} src={src} alt={`Imagem 1-${index + 1}`} className="w-full h-[200px]" />
          ))}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 xl:grid-cols-9 sm:gap-5 gap-2 opacity-40">
          {images2.slice(0, visibleImages).map((src, index) => (
            <img key={`img2-${index}`} src={src} alt={`Imagem 2-${index + 1}`} className="w-full h-[200px]" />
          ))}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 xl:grid-cols-9 sm:gap-5 gap-2 opacity-40">
          {images3.slice(0, visibleImages).map((src, index) => (
            <img key={`img3-${index}`} src={src} alt={`Imagem 3-${index + 1}`} className="w-full h-[200px]" />
          ))}
        </div>

        <div className="relative" style={{ backgroundColor: '#141414' }}>
          <div className="gallery grid grid-cols-3 sm:grid-cols-6 xl:grid-cols-9 sm:gap-5 gap-2 opacity-30">
            {images4.slice(0, visibleImages).map((src, index) => (
              <img key={`img4-${index}`} src={src} alt={`Imagem 4-${index + 1}`} className="w-full h-[200px]" />
            ))}
          </div>
          <div
            className="absolute bottom-0 left-0 w-full h-2/3 pointer-events-none"
            style={{
              background: `linear-gradient(to top, ${isWideScreen ? '#141414 50%' : '#141414 50%'}, rgba(20, 20, 20, 0) 100%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
};
