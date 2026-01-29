import SplitType from "split-type";

export class TextSplitter {
    text: string;
    splitType: SplitType | null = null;

    constructor(element: HTMLElement) {
        this.text = element.innerText;
        this.splitType = new SplitType(element, {
            types: "chars,words,lines",
            tagName: "span",
        });
    }

    revert() {
        if (this.splitType) {
            this.splitType.revert();
        }
    }
}
