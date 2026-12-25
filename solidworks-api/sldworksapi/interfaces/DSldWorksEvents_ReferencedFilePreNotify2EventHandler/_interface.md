---
type: event
interface: DSldWorksEvents_ReferencedFilePreNotify2EventHandler
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [file-io]
---

# DSldWorksEvents_ReferencedFilePreNotify2EventHandler

Notifies the user program before SOLIDWORKS opens the specified file with the specified status.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_ReferencedFilePreNotify2EventHandler(System.String FileName, System.Int32 FileStatus)
```

## Parameters

- `FileName` (System.String): Path and filename of file to open
- `FileStatus` (System.Int32): Open status as defined in swReferencedFileStatus_e

## Remarks

If developing a C++ application, use swAppReferencedFilePreNotify2 to register for this notification.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
