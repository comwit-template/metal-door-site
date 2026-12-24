import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Page from '../../../src/services/app/page/work-detail'

const meta = {
  id: 'app-work-detail',
  title: '사용자/기록 상세',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/works/stairwell', segments: [['id', 'stairwell']] } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
