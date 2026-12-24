import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { adminRoutes } from '../../../src/lib/admin-routes'
import Page from '../../../src/services/admin/page/work-edit'

const meta = {
  id: 'admin-work-edit',
  title: '어드민/기록 고치기',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: `${adminRoutes.works}/stairwell`, segments: [['id', 'stairwell']] } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const New: Story = {
  name: '새로 등록',
  parameters: {
    nextjs: { navigation: { pathname: `${adminRoutes.works}/new`, segments: [] } },
  },
}
