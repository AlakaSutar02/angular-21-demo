import type { Meta, StoryObj } from '@storybook/angular';
import { UiButtonComponent } from './ui-button.component';

const meta: Meta<UiButtonComponent> = {
  title: 'UI Components/Ui Button',
  component: UiButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    btnClick: { action: 'btnClick' },
  },
};

export default meta;

type Story = StoryObj<UiButtonComponent>;

export const Primary: Story = {
  args: {
    label: 'Primary Button',
    type: 'button',
    variant: 'primary',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
};

export const Secondary: Story = {
  args: {
    label: 'Secondary Button',
    type: 'button',
    variant: 'secondary',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
};

export const Link: Story = {
  args: {
    label: 'Link Button',
    type: 'button',
    variant: 'link',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Button',
    type: 'button',
    variant: 'primary',
    disabled: true,
    loading: false,
    fullWidth: false,
  },
};

export const Loading: Story = {
  args: {
    label: 'Loading Button',
    type: 'button',
    variant: 'primary',
    disabled: false,
    loading: true,
    fullWidth: false,
  },
};
