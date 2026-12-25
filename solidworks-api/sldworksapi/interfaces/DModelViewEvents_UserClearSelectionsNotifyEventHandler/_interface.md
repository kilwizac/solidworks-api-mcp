---
type: event
interface: DModelViewEvents_UserClearSelectionsNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [selections, ui]
---

# DModelViewEvents_UserClearSelectionsNotifyEventHandler

Fired when a user:
1. Clicks the right-mouse button when the pointer is over a selection box on a PropertyManager page.
2. Selects Clear Selections on the short-cut menu.

## Signature

```csharp
public delegate System.Int32 DModelViewEvents_UserClearSelectionsNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swViewUserClearSelectionsNotify to register for this notification.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
