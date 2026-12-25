---
type: method
interface: IUserNotificationHandler
member: OnUserResponseB
returns: void
docset: swpublished
deprecated: false
since_version: 2022 SP0
categories: [documents, ui]
---

# IUserNotificationHandler.OnUserResponseB

Called by SOLIDWORKS when the user selects the second response control.

## Signature

```csharp
void OnUserResponseB(System.Boolean DoNotShowAgain)
```

## Parameters

- `DoNotShowAgain` (System.Boolean): True to check "Don't Show Again", false to not

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IUserNotificationHandler](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IUserNotificationHandler.html)
