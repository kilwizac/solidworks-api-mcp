---
type: event
interface: DDrawingDocEvents_SaveToStorageStoreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings, file-io]
---

# DDrawingDocEvents_SaveToStorageStoreNotifyEventHandler

Fired when it is safe to save data to third-party IStorage storage.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_SaveToStorageStoreNotifyEventHandler()
```

## Remarks

Call IModelDocExtension::IGet3rdPartyStorageStore after receiving this notification.

If developing a C++ application, use swDrawingSaveToStorageStoreNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
