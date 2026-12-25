---
type: event
interface: DAssemblyDocEvents_LoadFromStorageStoreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_LoadFromStorageStoreNotifyEventHandler

Fired when it is safe to load data from third-party IStorage storage.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_LoadFromStorageStoreNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblyLoadFromStorageStoreNotify to register for this notification.

Call IModelDocExtension::IGet3rdPartyStorageStore after receiving this notification. This notification is sent even when the third-party storage node is empty.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
