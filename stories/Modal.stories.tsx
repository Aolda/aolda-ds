import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Button, Modal, Input, Checkbox } from '../src';

const meta = {
  title: 'Components/Modal',
  component: Modal,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);
    const [email, setEmail] = React.useState('');
    const [sendInvite, setSendInvite] = React.useState(true);

    return (
      <>
        <Button onClick={() => setOpen(true)}>새 멤버 초대</Button>
        <Modal open={open} onOpenChange={setOpen}>
          <Modal.Overlay />
          <Modal.Content>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 420 }}>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>새 멤버 초대</h2>
                <p style={{ color: 'var(--color-grayscale-700)', marginTop: 6, marginBottom: 0 }}>
                  팀에 초대할 이메일 주소를 입력하고, 초대장 발송 여부를 선택하세요.
                </p>
              </div>

              <Input
                label="이메일 주소"
                placeholder="name@example.com"
                width="full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Checkbox checked={sendInvite} onChange={() => setSendInvite((v) => !v)} />
                <span>초대장 이메일 발송</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
                <Button variant="grayscale-ghost" onClick={() => setOpen(false)}>
                  취소
                </Button>
                <Button
                  variant="primary-filled"
                  disabled={!email.includes('@')}
                  onClick={() => {
                    // 실제 앱에서는 서버 요청 후 피드백 처리
                    setOpen(false);
                  }}
                >
                  초대 보내기
                </Button>
              </div>
            </div>
          </Modal.Content>
        </Modal>
      </>
    );
  },
};
