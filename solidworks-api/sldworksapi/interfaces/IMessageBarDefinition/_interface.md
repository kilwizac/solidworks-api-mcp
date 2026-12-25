---
type: interface
interface: IMessageBarDefinition
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [ui]
---

# IMessageBarDefinition

Allows access to a message bar in an add-in.

## Remarks

A message bar:
- Allows an add-in to display a message to users.
- Is a modeless dialog that contains a unique message.
- Only appears within the context of a document open in its own frame.
- May be stacked with other message bars in the user interface.
- Requires an IMessageBarHandler to handle message bar events.

## Availability

Listed as new in SOLIDWORKS 2022 SP0 by the release notes.

## Examples

See the IMessageBarHandler examples.

## See Also

- `IUserNotificationDefinition`

## Accessors

- `ISldWorks.DefineMessageBar`
