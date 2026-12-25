---
type: event
interface: DPartDocEvents_ActiveConfigChangePostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [parts]
---

# DPartDocEvents_ActiveConfigChangePostNotifyEventHandler

Post-notifies the user program when the user has switched to a different configuration.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_ActiveConfigChangePostNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swPartConfigChangePostNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
