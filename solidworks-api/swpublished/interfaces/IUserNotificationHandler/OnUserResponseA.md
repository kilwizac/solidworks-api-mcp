---
type: method
interface: IUserNotificationHandler
member: OnUserResponseA
returns: void
docset: swpublished
deprecated: false
since_version: 2022 SP0
categories: [documents, ui]
---

# IUserNotificationHandler.OnUserResponseA

Called by SOLIDWORKS when the user selects the first response control.

## Signature

```csharp
void OnUserResponseA(System.Boolean DoNotShowAgain)
```

## Parameters

- `DoNotShowAgain` (System.Boolean): True to check "Don't Show Again", false to not

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IUserNotificationHandler](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IUserNotificationHandler.html)
