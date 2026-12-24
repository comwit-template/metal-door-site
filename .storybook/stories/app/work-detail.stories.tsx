import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { sampleData } from '../../../src/lib/sample-site'
import Page from '../../../src/services/app/page/work-detail'

const { id } = sampleData.works[0]

const meta = {
  id: 'app-work-detail',
  title: '사용자/기록 상세',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: `/works/${id}`, segments: [['id', id]] } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
