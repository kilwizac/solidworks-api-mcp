---
type: event
interface: DSldWorksEvents_OnIdleNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents]
---

# DSldWorksEvents_OnIdleNotifyEventHandler

Fired after all of the messages have been processed, included posted repaints; therefore, eliminating the need to call IModelDoc2::GraphicsRedraw2.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_OnIdleNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAppOnIdleNotify to register for this notification.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4
