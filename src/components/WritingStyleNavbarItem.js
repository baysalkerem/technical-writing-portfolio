import React from 'react';
import WritingStyleSwitch from './WritingStyleSwitch';
import styles from './WritingStyleSwitch.module.css';

export default function WritingStyleNavbarItem({mobile}) {
  // Mobile uses the shared drawer header, above either navigation menu.
  if (mobile) return null;

  return (
    <div className={styles.desktopItem}>
      <WritingStyleSwitch />
    </div>
  );
}
