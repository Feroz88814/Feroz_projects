import { useEffect, useRef } from 'react';

class TypeWriter {
    private txtElement: HTMLDivElement;
    private words: string[];
    private txt: string;
    private wordIndex: number;
    private wait: number;
    private isDeleting: boolean;
  
    constructor(txtElement: HTMLDivElement, words: string[], wait = 3000) {
      this.txtElement = txtElement;
      this.words = words;
      this.txt = '';
      this.wordIndex = 0;
      this.wait = parseInt(wait.toString(), 10);
      this.type();
      this.isDeleting = false;
    }
  
    type() {
      const current = this.wordIndex % this.words.length;
      const fullTxt = this.words[current];
  
      if (this.isDeleting) {
        this.txt = fullTxt.substring(0, this.txt.length - 1);
      } else {
        this.txt = fullTxt.substring(0, this.txt.length + 1);
      }
  
      this.txtElement.innerHTML = `<span class="txt" style="color: #e2000f;">${this.txt}</span>`;
  
      let typeSpeed = 150;
  
      if (this.isDeleting) {
        typeSpeed /= 2;
      }
  
      if (!this.isDeleting && this.txt === fullTxt) {
        typeSpeed = this.wait;
        this.isDeleting = true;
      } else if (this.isDeleting && this.txt === '') {
        this.isDeleting = false;
        this.wordIndex++;
        typeSpeed = 400;
      }
  
      setTimeout(() => this.type(), typeSpeed);
    }
  }

interface TypeWriterComponentProps {
  words: string[];
  wait: number;
}

const MultiTextAnimation: React.FC<TypeWriterComponentProps> = ({ words, wait }) => {
  const txtElementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (txtElementRef.current) {
      new TypeWriter(txtElementRef.current, words, wait);
    }
  }, [words, wait]);

  return (
    <>
      <span ref={txtElementRef} className="act-txt-type act-textgradient--pri act-pos-rel"></span>
    </>
  );
};

export default MultiTextAnimation;
