# 10. Integration: allowed sub-pages

Follows `../README.md`. Figure on `index.md`: classification (see `../README.md`). Sources: [Azure Integration Services](https://azure.microsoft.com/en-us/solutions/integration-services) (workflows, API management) and [Compare messaging services](https://learn.microsoft.com/en-us/azure/service-bus-messaging/compare-messaging-services) (messages versus events).

## Sub-pages

| No. | File | Title (group name in the figure) | Sources | Allowed sections (the groups of the sub-page figure, in figure order) |
|---|---|---|---|---|
| 10.1 | `workflows.md` | Workflows | [Azure Integration Services](https://azure.microsoft.com/en-us/solutions/integration-services); [What is Azure Logic Apps?](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview); [Schedules for recurring workflow triggers in Azure Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/concepts-schedule-automated-recurring-tasks-workflows) (Recurrence); [Handle workflow errors and exceptions in Azure Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/error-exception-handling) (Run after) | 10.1.1 Azure Logic Apps |
| 10.2 | `api-management.md` | API management | [What is Azure API Management?](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts) | 10.2.1 Azure API Management |
| 10.3 | `messages.md` | Messages | [What is Azure Service Bus?](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-messaging-overview); [What is Azure Queue Storage?](https://learn.microsoft.com/en-us/azure/storage/queues/storage-queues-introduction) | 10.3.1 Azure Service Bus, 10.3.2 Azure Queue Storage |
| 10.4 | `events.md` | Events | [What is Azure Event Grid?](https://learn.microsoft.com/en-us/azure/event-grid/overview); [What is Azure Event Hubs?](https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-about); [What is Azure Web PubSub service?](https://learn.microsoft.com/en-us/azure/azure-web-pubsub/overview) | 10.4.1 Azure Event Grid, 10.4.2 Azure Event Hubs, 10.4.3 Azure Web PubSub |

Each service row quotes the service's own overview; Azure Queue Storage also has a row in 8.3 Storage services. The comparison of Event Grid, Event Hubs and Service Bus (purpose, data model, ordering, transactions) is a comparison figure on 10.4, with a link from 10.3. Azure Data Factory belongs to 9. Analytics and Azure Functions to 3. Compute.

On 2026-12-04, for CST8912 Lab 10 (Logic Apps), 10.1 gained the side group Azure Logic Apps: the six terms of the overview's "Key terms" table used in the lab (Integration account, the seventh, is not used and was left out), then Recurrence and Run after from their own Logic Apps pages.
