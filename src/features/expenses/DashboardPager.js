import { StyleSheet, View } from 'react-native';

export default function DashboardPager({ activePage, pages }) {
  return <View style={styles.page}>{pages[activePage]?.content}</View>;
}

const styles = StyleSheet.create({
  page: { flex: 1 },
});
