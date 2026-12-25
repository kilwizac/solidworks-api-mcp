---
type: event
interface: DDrawingDocEvents_LoadFromStorageStoreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_LoadFromStorageStoreNotifyEventHandler

Fired when it is safe to load data from third-party IStorage storage.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_LoadFromStorageStoreNotifyEventHandler()
```

## Remarks

Call IModelDocExtension::IGet3rdPartyStorageStore after receiving this notification. This notification is sent even when the third-party storage node is empty.

If developing a C++ application, use swDrawingLoadFromStorageStoreNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
