---
type: method
interface: IModelDocExtension
member: PublishSTEP242File
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2017 SP0
categories: [core, file-io, ui]
---

# IModelDocExtension.PublishSTEP242File

Obsolete. Superseded by IModelDocExtension::PublishSTEP242File2.

## Signature

```csharp
System.Int32 PublishSTEP242File(System.String Path)
```

## Parameters

- `Path` (System.String): Full qualified path to which to export the SOLIDWORKS MBD 3D part or assembly; use .STP for the file name extension

## Return Value

Status as defined in swStep242Error_e

## Remarks

This method requires that the SOLDWORKS MBD add-in be loaded. (ISldWorks::LoadAddIn)

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## See Also

- `IModelDocExtension.PublishTo3DPDF`
- `IMBD3DPdfData.CreateAttachSTEP242`
