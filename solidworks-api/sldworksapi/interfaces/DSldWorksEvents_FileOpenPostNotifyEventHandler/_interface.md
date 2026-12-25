---
type: event
interface: DSldWorksEvents_FileOpenPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [file-io]
---

# DSldWorksEvents_FileOpenPostNotifyEventHandler

Post-notifies the user program when a file has been opened.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_FileOpenPostNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the opened file

## Remarks

This is the last event fired before control returns to the user. This event indicates that methods that modify references, reload documents, or close documents can be called.

If developing a C++ application, use swAppFileOpenPostNotify to register for this notification.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4
