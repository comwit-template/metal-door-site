import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import Page from '../../../src/services/app/page/home'

const meta = {
  id: 'app-home',
  title: '사용자/홈',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Picked: Story = {
  name: '문을 고른 뒤',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const name of ['두 짝', '벽돌색', '긴 손잡이'])
      await userEvent.click(await canvas.findByRole('button', { name }))
    await expect(
      (await canvas.findAllByRole('img', { name: /두 짝.*벽돌색.*긴 손잡이/ }))[0],
    ).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: '처음부터' })).toBeVisible()
  },
}
