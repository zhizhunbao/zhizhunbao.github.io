---
title: "7.2 Recover abandoned carts"
description: "Stripe Docs, 7. Prebuilt components: 7.2 Recover abandoned carts; what cart abandonment is, when a Checkout Session counts as abandoned, and the webhook that reports it."
ms.date: 2026-12-06
---

# 7.2 Recover abandoned carts

Parts:

- Collect promotional consent
- Configure recovery
- Get notified of abandonment
- Send recovery emails
- Adjust session expiration (optional)
- Track conversion (optional)
- Offer promotion codes in recovery emails (optional)

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **7.2 Recover abandoned carts**<br>挽回放弃的购物车 | Learn how to **recover abandoned Checkout pages** and **boost revenue**. | 了解如何**挽回被放弃的 Checkout 页面**并**提高收入**。 | [Stripe, n.d., "Recover abandoned carts"](https://docs.stripe.com/payments/checkout/abandoned-carts) |
| **Cart abandonment**<br>放弃购物车 | In e-commerce, cart abandonment is when **customers leave the checkout flow** before **completing their purchase**. | 在电子商务中，放弃购物车指**顾客离开结账流程**时还没有**完成购买**。 | [Stripe, n.d., "Recover abandoned carts"](https://docs.stripe.com/payments/checkout/abandoned-carts) |
| **Abandoned Checkout Session**<br>被放弃的 Checkout Session | A Checkout Session becomes abandoned when it **reaches its expires_at timestamp** and the customer **hasn’t completed checking out**. | 一个 Checkout Session **到了它的 expires_at 时间**而顾客**还没有完成结账**，就成为被放弃的 Session。 | [Stripe, n.d., "Recover abandoned carts", Configure recovery](https://docs.stripe.com/payments/checkout/abandoned-carts#configure-recovery) |
| **checkout.session.expired**<br>Checkout Session 过期事件 | Listen to the checkout.session.expired webhook to **be notified** when customers **abandon Checkout** and sessions expire. | 监听 checkout.session.expired 这个 webhook，在顾客**放弃 Checkout**、Session 过期时**收到通知**。 | [Stripe, n.d., "Recover abandoned carts", Get notified of abandonment](https://docs.stripe.com/payments/checkout/abandoned-carts#webhook) |

## References

Stripe. (n.d.). *Recover abandoned carts*. Stripe Documentation. Retrieved December 6, 2026, from <https://docs.stripe.com/payments/checkout/abandoned-carts>
