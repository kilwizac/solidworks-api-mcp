---
type: event
interface: DSldWorksEvents_Begin3DInterconnectTranslationNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# DSldWorksEvents_Begin3DInterconnectTranslationNotifyEventHandler

Notifies the user program when the SOLIDWORKS application starts to import or export a third-party native CAD file.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_Begin3DInterconnectTranslationNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of imported or exported third-party native CAD file

## Remarks

If developing a C++ application, use swAppBegin3DInterconnectTranslationNotify to register for this notification.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IImport3DInterconnectData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IImport3DInterconnectData.html)
