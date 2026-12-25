---
type: event
interface: DPartDocEvents_LoadFromStorageStoreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [parts]
---

# DPartDocEvents_LoadFromStorageStoreNotifyEventHandler

Fired when it is safe to load data from third-party IStorage storage.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_LoadFromStorageStoreNotifyEventHandler()
```

## Remarks

Call IModelDocExtension::IGet3rdPartyStorageStore after receiving this notification. This notification is sent even when the third-party storage node is empty.

If developing a C++ application, use swPartLoadFromStorageStoreNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
