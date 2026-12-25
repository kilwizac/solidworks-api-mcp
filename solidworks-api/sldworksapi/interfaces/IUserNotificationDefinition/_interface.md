---
type: interface
interface: IUserNotificationDefinition
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [ui]
---

# IUserNotificationDefinition

Allows access to a user notification of an add-in.

## Remarks

A user notification is an add-in dialog that:
- Allows an add-in to display a unique message to SOLIDWORKS Design users.
- Is modeless.
- May appear within the context of a document open in its own frame or within SOLIDWORKS itself.
- Replaces any previously displayed user notification.
- Requires an IUserNotificationHandler to handle user notification events.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

See the examples.

## See Also

- `IMessageBarDefinition`

## Accessors

- `ISldWorks.DefineUserNotification`
