---
type: event
interface: DSldWorksEvents_ReferencedFilePreNotifyEventHandler
docset: sldworksapi
deprecated: true
since_version: 2005 SP1
categories: [file-io]
---

# DSldWorksEvents_ReferencedFilePreNotifyEventHandler

Obsolete. Superseded by DSldWorksEvents_ReferencedFilePreNotify2EventHandler.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_ReferencedFilePreNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and filename of referenced file

## Remarks

If developing a C++ application, use swAppReferencedFilePreNotify to register for this notification.

## Availability

SOLIDWORKS 2005 SP1, Revision Number 13.1
