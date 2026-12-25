---
type: event
interface: DDrawingDocEvents_AutoSaveToStorageStoreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings, file-io]
---

# DDrawingDocEvents_AutoSaveToStorageStoreNotifyEventHandler

Fired when the drawing document is automatically saved to third-party IStorage storage.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_AutoSaveToStorageStoreNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swDrawingAutoSaveToStorageStoreNotify to register for this notification.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
