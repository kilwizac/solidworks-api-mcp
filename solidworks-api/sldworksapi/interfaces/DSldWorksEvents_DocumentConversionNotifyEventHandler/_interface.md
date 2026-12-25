---
type: event
interface: DSldWorksEvents_DocumentConversionNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# DSldWorksEvents_DocumentConversionNotifyEventHandler

Post-notifies the user program that a file has been converted from an older version of SOLIDWORKS during the open operation.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_DocumentConversionNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the converted file

## Remarks

Any number of these notifications may be sent at the end of an open operation because an open operation of an assembly or drawing may cause multiple files to open. In this scenario, all of the opened files may have been converted.

If developing a C++ application, use swAppDocumentConversionNotify to register for this notification.
