---
type: event
interface: DAssemblyDocEvents_FileSavePostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies, file-io]
---

# DAssemblyDocEvents_FileSavePostNotifyEventHandler

Post-notifies the user program when a file is saved in SOLIDWORKS Design.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FileSavePostNotifyEventHandler(System.Int32 saveType, System.String FileName)
```

## Parameters

- `saveType` (System.Int32): Type of save as defined in swFileSaveTypes_e
- `FileName` (System.String): Saved file name

## Remarks

If developing a C++ application, use swAssemblyFileSavePostNotify to register for this notification.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
