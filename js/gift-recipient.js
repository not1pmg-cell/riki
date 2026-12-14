// Use the same recipient for the visible handle and Telegram link.
// A launch URL must never be able to redirect a gift to another account.
const username = 'ibrokhimc'
export const giftHandle = '@' + username
export const giftProfile = 'https://t.me/' + username

export function openGiftProfile() {
  const app = window.Telegram?.WebApp
  if (app?.initData && app.openTelegramLink) {
    try {
      app.openTelegramLink(giftProfile)
      return
    } catch {
      // Older Telegram clients can expose the method without supporting it.
    }
  }
  window.open(giftProfile, '_blank', 'noopener,noreferrer')
}
