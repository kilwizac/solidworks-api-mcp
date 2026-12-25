---
type: event
interface: DAssemblyDocEvents_BodyVisibleChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies, geometry]
---

# DAssemblyDocEvents_BodyVisibleChangeNotifyEventHandler

Notifies the application that the visible state of a body within this assembly has changed.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_BodyVisibleChangeNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblyBeginInContextEditNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
