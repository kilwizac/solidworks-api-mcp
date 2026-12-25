---
type: event
interface: DDrawingDocEvents_ActiveConfigChangePostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_ActiveConfigChangePostNotifyEventHandler

Post-notifies the user program when the user has switched to a different configuration.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_ActiveConfigChangePostNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swDrawingConfigChangePostNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
