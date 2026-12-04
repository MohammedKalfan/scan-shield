import { RiskLevel } from './engine';

export const LEVEL_META: Record<RiskLevel, { label: string; icon: string }> = {
  safe: { label: 'Safe', icon: 'safe' },
  suspicious: { label: 'Suspicious', icon: 'suspicious' },
  high: { label: 'High Risk', icon: 'high' },
};

export interface Preset {
  id: string;
  label: string;
  tab: 'text' | 'url';
  hint: string;
  badge: RiskLevel;
  text: string;
  url?: string;
}

export const PRESETS: Preset[] = [
  {
    id: 'kyc',
    label: 'Fake KYC Update',
    tab: 'text',
    hint: 'High Risk',
    badge: 'high',
    text:
      'Dear Customer, your bank account will be BLOCKED within 24 hours as your KYC has expired. ' +
      'Update your PAN and Aadhaar details IMMEDIATELY by clicking https://sbi-kyc-update-verify.xyz/form ' +
      'to avoid suspension. - SBI Security Team',
  },
  {
    id: 'upi',
    label: 'UPI Collect Trap',
    tab: 'text',
    hint: 'High Risk',
    badge: 'high',
    text:
      'Congratulations! You have WON a cash prize of Rs 25,000 in our lucky draw. ' +
      'To receive the money, send Rs 10 as processing fee via UPI collect request. ' +
      'Enter your UPI PIN to approve and get the reward instantly. bit.ly/win-prize-2026',
  },
  {
    id: 'courier',
    label: 'Fake Courier Link',
    tab: 'text',
    hint: 'Suspicious / High Risk',
    badge: 'high',
    text:
      'Your package is on hold due to an unpaid address fee. Pay Rs 2.99 immediately at ' +
      'https://deliv-express.top/pay to release your parcel today, or it will be returned. ' +
      'Track: tiny.cc/pkg742',
  },
  {
    id: 'safebank',
    label: 'Safe Bank Alert',
    tab: 'text',
    hint: 'Safe',
    badge: 'safe',
    text:
      'Dear Customer, Rs 5,000.00 was credited to your account XX4412 on 04-12-26. ' +
      'Available balance: Rs 18,240.55. - HDFC Bank',
  },
];
