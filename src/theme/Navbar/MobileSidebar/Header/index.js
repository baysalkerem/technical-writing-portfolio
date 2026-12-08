import React from 'react';
import OriginalHeader from '@theme-original/Navbar/MobileSidebar/Header';
import WritingStyleSwitch from '@site/src/components/WritingStyleSwitch';
import styles from '@site/src/components/WritingStyleSwitch.module.css';

export default function MobileSidebarHeader(props) {
  return (
    <>
      <OriginalHeader {...props} />
      <div className={styles.mobileItem}>
        <WritingStyleSwitch />
      </div>
    </>
  );
}
