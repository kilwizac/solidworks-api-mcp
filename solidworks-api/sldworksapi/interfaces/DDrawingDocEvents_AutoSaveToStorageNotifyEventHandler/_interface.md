---
type: event
interface: DDrawingDocEvents_AutoSaveToStorageNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [drawings, file-io]
---

# DDrawingDocEvents_AutoSaveToStorageNotifyEventHandler

Fired when the drawing document is automatically saved to third-party IStream storage.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_AutoSaveToStorageNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swDrawingAutoSaveToStorageNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
