---
type: event
interface: DSWPropertySheetEvents_OnCancelNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents]
---

# DSWPropertySheetEvents_OnCancelNotifyEventHandler

Fired when the Cancel button on the property sheet is clicked. Your add-in can perform clean-up activities in this event.

## Signature

```csharp
public delegate System.Int32 DSWPropertySheetEvents_OnCancelNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swPropertySheetOnCancelNotify to register for this notification.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4
