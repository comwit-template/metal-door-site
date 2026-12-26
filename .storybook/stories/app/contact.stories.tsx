import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import Page from '../../../src/services/app/page/contact'
import { inquiry } from '../../mocks/api/app-inquiry'

const meta = {
  id: 'app-contact',
  title: '사용자/견적 문의',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/contact' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Missing: Story = {
  name: '빈칸이 있을 때',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: /견적 문의 보내기|문의 내용 미리보기/ }))
    await expect(await canvas.findByText('시공 품목을 선택해 주세요.')).toBeVisible()
    await expect(canvas.getByText('시공 지역을 입력해 주세요.')).toBeVisible()
    await expect(inquiry.create).not.toHaveBeenCalled()
  },
}
export const WithDoor: Story = {
  name: '문을 담은 뒤',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: sampleData.content.services[0].title }))
    await userEvent.click(canvas.getByRole('button', { name: '문 사양 선택하기' }))
    await expect((await canvas.findAllByRole('img', { name: /^문 그림/ }))[0]).toBeInTheDocument()
  },
}
