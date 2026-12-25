---
type: event
interface: DSldWorksEvents_FileCloseNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [file-io]
---

# DSldWorksEvents_FileCloseNotifyEventHandler

Notifies the user program when SOLIDWORKS is finished closing a file.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_FileCloseNotifyEventHandler(System.String FileName, System.Int32 reason)
```

## Parameters

- `FileName` (System.String): Name of closed file
- `reason` (System.Int32): Reason for closing as defined in swFileCloseNotifyReason_e

## Remarks

This event occurs after a drawing document is closed using ISldWorks::CloseAndReopen.

If developing a C++ application, use swAppFileCloseNotify to register for this notification.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

Contact SOLIDWORKS API Support to obtain Close and Reopen a Drawing Document (VBA, VB.NET, C#).
