---
type: method
interface: ISMNormalCutFeatureData
member: AddAGroupOfFaces
returns: void
docset: sldworksapi
deprecated: true
since_version: 2018 SP0
categories: [features, geometry]
---

# ISMNormalCutFeatureData.AddAGroupOfFaces

Obsolete. See ISMNormalCutFeatureData2.

## Signature

```csharp
void AddAGroupOfFaces(System.Object FaceArray, out System.Int32 Error)
```

## Parameters

- `FaceArray` (System.Object): Array of cut-extrude faces
- `Error` (System.Int32): Error code as defined in swSMNormalCutError_e

## Remarks

FaceArray contains the non-normal side walls of a cut in a sheet metal part.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IFeatureManager::AddSMNormalCutType](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFeatureManager~AddSMNormalCutType.html)

## See Also

- `ISMNormalCutFeatureData.RemoveAGroupOfFaces`
