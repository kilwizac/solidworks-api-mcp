---
type: event
interface: DAssemblyDocEvents_AutoSaveToStorageNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies, file-io]
---

# DAssemblyDocEvents_AutoSaveToStorageNotifyEventHandler

Fired when the assembly document is automatically saved to third-party IStream storage.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_AutoSaveToStorageNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblyAutoSaveToStorageNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
