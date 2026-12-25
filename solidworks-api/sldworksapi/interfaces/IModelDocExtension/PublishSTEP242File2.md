---
type: method
interface: IModelDocExtension
member: PublishSTEP242File2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2025 SP3
categories: [core, file-io, ui]
---

# IModelDocExtension.PublishSTEP242File2

Exports the SOLIDWORKS MBD 3D part or assembly to a STEP 242 file.

## Signature

```csharp
System.Int32 PublishSTEP242File2(System.Object MBDSTEP242Data)
```

## Parameters

- `MBDSTEP242Data` (System.Object): IMBDSTEP242Data

## Return Value

Status as defined by swStep242Error_e

## Remarks

This method requires that the SOLDWORKS MBD add-in be loaded. (ISldWorks::LoadAddIn)

See the SOLIDWORKS Help for details about MBD.

## Availability

SOLIDWORKS 2025 SP03, Revision Number 33.3

## Examples

See the IMBDSTEP242Data example.

## See Also

- `IModelDocExtension.PublishTo3DPDF`
- `IMBD3DPdfData.CreateAttachSTEP242`
