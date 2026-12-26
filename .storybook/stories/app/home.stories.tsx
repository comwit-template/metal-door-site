import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import Page from '../../../src/services/app/page/home'

const { colors, handles } = sampleData.content.door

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
    const color = colors.at(-1)!.name
    const handle = handles.at(-1)!.name
    for (const name of ['두 짝', color, handle])
      await userEvent.click(await canvas.findByRole('button', { name }))
    await expect(
      (await canvas.findAllByRole('img', { name: new RegExp(`두 짝.*${color}.*${handle}`) }))[0],
    ).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: '선택 초기화' })).toBeVisible()
  },
}
