import { render, screen } from '@testing-library/react-native';
import HomeScreen from '../src/app';

test('초기 화면에 완료 문구만 표시한다', async () => {
  await render(<HomeScreen />);
  expect(screen.getAllByText(/.+/)).toHaveLength(1);
  expect(
    screen.getByText('프로젝트 초기화가 완료되었습니다.'),
  ).toBeOnTheScreen();
});
