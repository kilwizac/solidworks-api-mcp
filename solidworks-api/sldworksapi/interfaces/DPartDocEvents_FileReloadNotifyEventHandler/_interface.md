---
type: event
interface: DPartDocEvents_FileReloadNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [file-io, parts]
---

# DPartDocEvents_FileReloadNotifyEventHandler

Post-notifies the user program when a part document is reloaded.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FileReloadNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swPartFileReloadNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
