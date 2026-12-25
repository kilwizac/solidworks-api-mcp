---
type: event
interface: DPartDocEvents_FileSavePostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [file-io, parts]
---

# DPartDocEvents_FileSavePostNotifyEventHandler

Post-notifies the user program when a part document is saved.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FileSavePostNotifyEventHandler(System.Int32 saveType, System.String FileName)
```

## Parameters

- `saveType` (System.Int32): Type of save as defined in swFileSaveTypes_e
- `FileName` (System.String): Saved file name

## Remarks

If developing a C++ application, use swPartFileSavePostNotify to register for this notification.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
