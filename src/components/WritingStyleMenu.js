import React, {useEffect, useId, useRef, useState} from 'react';
import {styleGuides, useWritingStyle} from './WritingStyle';
import {WritingStyleHelp} from './WritingStyleSwitch';
import styles from './WritingStyleMenu.module.css';
import helpStyles from './WritingStyleSwitch.module.css';

const choices = Object.entries(styleGuides);

export default function WritingStyleMenu() {
  const {style, setStyle} = useWritingStyle();
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);
  const id = useId();
  const menuId = `${id}-menu`;
  const helpId = `${id}-help`;

  useEffect(() => {
    if (open) itemRefs.current[focusedIndex]?.focus();
  }, [open, focusedIndex]);

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener('pointerdown', dismissOutside, true);
    return () => document.removeEventListener('pointerdown', dismissOutside, true);
  }, [open]);

  function openAt(index) {
    setFocusedIndex(index);
    setOpen(true);
  }

  function closeAndFocusTrigger() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function moveFocus(event) {
    let nextIndex;
    if (event.key === 'ArrowDown') nextIndex = (focusedIndex + 1) % choices.length;
    else if (event.key === 'ArrowUp') nextIndex = (focusedIndex - 1 + choices.length) % choices.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = choices.length - 1;
    else if (event.key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey) {
      const match = choices.findIndex(([, guide]) => guide.label.toLowerCase().startsWith(event.key.toLowerCase()));
      if (match >= 0) nextIndex = match;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      setFocusedIndex(nextIndex);
    }
  }

  return (
    <div
      className={`${styles.root} ${helpStyles.switch}`}
      ref={rootRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          closeAndFocusTrigger();
        }
      }}>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-label={`Writing style: ${styleGuides[style].label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        title={`Writing style: ${styleGuides[style].label}`}
        onClick={() => {
          if (open) setOpen(false);
          else openAt(choices.findIndex(([value]) => value === style));
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            openAt(event.key === 'ArrowDown' ? 0 : choices.length - 1);
          }
        }}>
        Style
        <svg className={styles.chevron} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <WritingStyleHelp onOpen={() => setOpen(false)} />
      <div className={styles.popover} hidden={!open}>
        <div id={menuId} role="menu" aria-label="Writing style" aria-describedby={helpId} onKeyDown={moveFocus}>
          {choices.map(([value, guide], index) => (
            <button
              key={value}
              ref={(element) => { itemRefs.current[index] = element; }}
              type="button"
              className={styles.item}
              role="menuitemradio"
              aria-checked={style === value}
              tabIndex={index === focusedIndex ? 0 : -1}
              onFocus={() => setFocusedIndex(index)}
              onClick={() => {
                setStyle(value);
                closeAndFocusTrigger();
              }}>
              {guide.label}
              <svg className={styles.check} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="m3 8 3 3 7-7" stroke="currentColor" strokeWidth="1.75" />
              </svg>
            </button>
          ))}
        </div>
        <p id={helpId} className={styles.help}>
          Choose the writing style for all pages. Technical details stay the same.
        </p>
      </div>
    </div>
  );
}
