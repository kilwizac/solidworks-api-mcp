---
type: method
interface: IModelDocExtension
member: ShowUserNotification
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [core, ui]
---

# IModelDocExtension.ShowUserNotification

Displays the specified user notfication for this document.

## Signature

```csharp
System.Int32 ShowUserNotification(System.Object Definition, System.Object Handler)
```

## Parameters

- `Definition` (System.Object): IUserNotificationDefinition
- `Handler` (System.Object): IUserNotificationHandler

## Return Value

Result code as defined by swShowNotificationResult_e

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

See the IUserNotificationHandler examples.
