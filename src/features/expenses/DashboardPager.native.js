import { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import PagerView from 'react-native-pager-view';

export default function DashboardPager({ activePage, pages, onChangePage, onPageProgress, enabled, reduceMotion }) {
  const pager = useRef(null);
  const nativePage = useRef(activePage);
  const initialPage = useRef(activePage);

  useEffect(() => {
    if (nativePage.current === activePage) return;
    nativePage.current = activePage;
    if (reduceMotion) {
      pager.current?.setPageWithoutAnimation(activePage);
    } else {
      pager.current?.setPage(activePage);
    }
  }, [activePage, reduceMotion]);

  return (
    <PagerView
      ref={pager}
      style={styles.pager}
      initialPage={initialPage.current}
      scrollEnabled={enabled}
      onPageScroll={onPageProgress && (({ nativeEvent: { position, offset } }) => {
        onPageProgress(position + offset);
      })}
      onPageSelected={({ nativeEvent }) => {
        nativePage.current = nativeEvent.position;
        onChangePage(nativeEvent.position);
      }}
    >
      {pages.map(({ name, content }, index) => (
        <View
          key={name}
          collapsable={false}
          style={styles.page}
          accessibilityElementsHidden={index !== activePage}
          importantForAccessibility={index === activePage ? 'auto' : 'no-hide-descendants'}
        >
          {content}
        </View>
      ))}
    </PagerView>
  );
}

const styles = StyleSheet.create({
  pager: { flex: 1 },
  page: { width: '100%', height: '100%' },
});
