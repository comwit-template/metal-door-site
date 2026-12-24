import type { Preview } from '@storybook/nextjs-vite'
import { RootLayoutClient } from '../src/lib/layout/client'
import '@fontsource/gothic-a1/800.css'
import '@fontsource/gothic-a1/900.css'
import '../src/app/globals.css'
import './preview.css'
import { withPageShell } from './stories/shell'
import { resetInquiries } from './mocks/api/admin-inquiry'
import { adminUser } from './mocks/api/admin-user'
import { initialUserForPage } from './mocks/session'

const preview: Preview = {
  beforeEach(context) {
    resetInquiries()
    sessionStorage.removeItem('site:door')
    adminUser.getMe.mockReset().mockImplementation(async () =>
      initialUserForPage(context.title, context.parameters.nextjs?.navigation?.pathname),
    )
  },
  parameters: {
    layout: 'fullscreen',
    nextjs: { appDirectory: true },
    options: {
      storySort: {
        order: ['디자인 시스템', '사용자', ['홈', '만드는 것', '작업 기록', '기록 상세', '견적 문의'], '어드민', '*'],
      },
    },
  },
  decorators: [
    withPageShell,
    (Story, context) => (
      <RootLayoutClient key={context.id}>
        <Story />
      </RootLayoutClient>
    ),
  ],
}

export default preview
