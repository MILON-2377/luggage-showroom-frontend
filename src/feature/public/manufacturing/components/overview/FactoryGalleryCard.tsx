"use client";

import Image from "next/image";
import { Component } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { GalleryImage } from "../../types/manufacturing.types";

const number = (n: number) => String(n).padStart(2, "0");

export default class FactoryGalleryCard extends Component<{
  images: GalleryImage[];
}> {
  state = { selected: 0 };

  render() {
    const { images } = this.props;
    const count = images.length;
    if (!count) return null;
    const selected = this.state.selected % count;
    const current = images[selected];

    return (
      <figure className="atelier-photos">
        <div className="atelier-print">
          {images.map((image, i) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              aria-hidden={i !== selected}
              fill
              sizes="(max-width: 820px) 100vw, (max-width: 1360px) 60vw, 800px"
              className="object-cover"
            />
          ))}
        </div>
        <figcaption className="atelier-folio">
          <div className="atelier-count" aria-hidden="true">
            <em>{number(selected + 1)}</em> / {number(count)}
            <span />
            <b>CC</b>
          </div>
          <div
            className="atelier-title font-serif"
            aria-live="polite"
            aria-atomic="true"
          >
            <span key={current.src}>{current.caption}</span>
          </div>
          {count > 1 && (
            <>
              <div className="atelier-strip">
                {images.map((image, i) => (
                  <button
                    key={image.src}
                    type="button"
                    aria-label={image.caption || image.alt}
                    aria-pressed={i === selected}
                    onClick={() => this.setState({ selected: i })}
                  >
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="100px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
              <div className="atelier-arrows">
                {[-1, 1].map((direction) => {
                  const next = (selected + direction + count) % count;
                  const Icon = direction === 1 ? ArrowRight : ArrowLeft;
                  return (
                    <button
                      type="button"
                      key={direction}
                      aria-label={
                        (direction === 1 ? "→ " : "← ") +
                        (images[next].caption || images[next].alt)
                      }
                      onClick={() => this.setState({ selected: next })}
                    >
                      <Icon size={21} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </figcaption>
      </figure>
    );
  }
}
