import {useState} from "react";

export function PrimaryButton({initialButtonText, onClickHandler}: { initialButtonText: string, onClickHandler: any }) {

    return (<button onClick={(event) => onClickHandler ? onClickHandler(event) : undefined}
                    className={"button-primary"}>{initialButtonText}</button>)
}

export function SecondaryButton({initialButtonText, onClickHandler}: {
    initialButtonText: string,
    onClickHandler: any
}) {

    return (<button onClick={() => onClickHandler ? onClickHandler() : undefined}
                    className={"button-secondary"}>{initialButtonText}</button>)
}


//TODO: refactor to accept an array of values that would be converted to items
export function ImagesCarousel() {

    const NO_OF_ITEMS: number = 9;
    const OUTER_MARGIN_ITEMS: number = 2;
    const INNER_MARGIN_ITEMS: number = 1;
    const [activeImage, setActiveImage] = useState<number>(0);
    const [directionIndex, setDirectionIndex] = useState<number>(0);

    const switchImageOnClick = (input, event) => {

        setDirectionIndex(input);
        if (activeImage + input === NO_OF_ITEMS) {
            setActiveImage(0);
        } else if (activeImage + input === -1) {
            setActiveImage(NO_OF_ITEMS-1);
        } else {
            setActiveImage(activeImage + input);
        }

    }

    function isImageWithinMargin(imageIndex: number, currentIndex: number, margin: number) {

        return (imageIndex >= currentIndex && imageIndex <= currentIndex + margin)
            || (imageIndex < currentIndex && imageIndex >= currentIndex - margin);
    }

    function getImageCssClasses(imageCounterId: number): string {

        if (!isImageWithinMargin(imageCounterId, activeImage, OUTER_MARGIN_ITEMS)) {
            return "carousel-image display-none-important";
        } else {
            if (activeImage === imageCounterId) {
                if (directionIndex > 0) {
                    return "carousel-image-full-size-from-right carousel-image";
                } else {
                    return "carousel-image-full-size-from-left carousel-image";
                }
            } else {
                if (isImageWithinMargin(imageCounterId, activeImage, INNER_MARGIN_ITEMS)) {
                    return "carousel-image carousel-image-margin";
                } else {
                    return "carousel-image carousel-image-margin-outer";
                }
            }
        }
    }

    return (<div className={'carousel-container'}>
        <a className={'image-switch-anchor'} onClick={(event) => switchImageOnClick(-1, event)}>Prev</a>

        <div className={'carousel-image-container'}>
            <div className={getImageCssClasses(0)}>
                <h1>First</h1>
            </div>
            <div className={getImageCssClasses(1)}>
                <h1>Second</h1>
            </div>
            <div className={getImageCssClasses(2)}>
                <h1>Third</h1>
            </div>
            <div className={getImageCssClasses(3)}>
                <h1>Fourth</h1>
            </div>
            <div className={getImageCssClasses(4)}>
                <h1>Fifth</h1>
            </div>
            <div className={getImageCssClasses(5)}>
                <h1>Sixth</h1>
            </div>
            <div className={getImageCssClasses(6)}>
                <h1>Seventh</h1>
            </div>
            <div className={getImageCssClasses(7)}>
                <h1>Eighth</h1>
            </div>
            <div className={getImageCssClasses(8)}>
                <h1>Ninth</h1>
            </div>

        </div>

        <a className={'image-switch-anchor'} onClick={(event) => switchImageOnClick(1, event)}>Next</a>
    </div>)
}