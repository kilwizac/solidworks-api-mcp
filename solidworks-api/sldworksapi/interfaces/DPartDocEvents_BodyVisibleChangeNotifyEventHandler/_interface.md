---
type: event
interface: DPartDocEvents_BodyVisibleChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [geometry, parts]
---

# DPartDocEvents_BodyVisibleChangeNotifyEventHandler

Fired whenever the visible state of a body within this part changes.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_BodyVisibleChangeNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swPartBodyVisibleChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
