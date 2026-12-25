---
type: event
interface: DDrawingDocEvents_ActiveConfigChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_ActiveConfigChangeNotifyEventHandler

Pre-notifies the user program when the user is about to switch to a different configuration.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_ActiveConfigChangeNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swDrawingConfigChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
