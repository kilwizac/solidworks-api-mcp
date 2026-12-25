---
type: event
interface: DDrawingDocEvents_FileReloadPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings, file-io]
---

# DDrawingDocEvents_FileReloadPreNotifyEventHandler

Pre-notifies the user application when a drawing document is reloaded.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_FileReloadPreNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swDrawingFileReloadPreNotify to register for this notification.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0
