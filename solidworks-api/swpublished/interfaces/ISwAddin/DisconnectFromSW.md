---
type: method
interface: ISwAddin
member: DisconnectFromSW
returns: System.Boolean
docset: swpublished
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# ISwAddin.DisconnectFromSW

Calls this method when SOLIDWORKS is about to be destroyed.

## Signature

```csharp
System.Boolean DisconnectFromSW()
```

## Return Value

True if the add-in disconnected successfully, false if not

## Remarks

This is a pre-notification. Add-ins should perform any clean up inside this event.

When this method is called, remove and release all user-interface items related to this add-in (for example, menus, and toolbars).

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
