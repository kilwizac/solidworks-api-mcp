---
type: event
interface: DSWPropertySheetEvents_DestroyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# DSWPropertySheetEvents_DestroyNotifyEventHandler

Fired when the property sheet is in the process of being destroyed.

## Signature

```csharp
public delegate System.Int32 DSWPropertySheetEvents_DestroyNotifyEventHandler()
```

## Remarks

When this event is fired, the window associated with the destroyed property sheet is still alive, but any API pages have already been removed.

If developing a C++ application, use swPropertySheetDestroyNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
