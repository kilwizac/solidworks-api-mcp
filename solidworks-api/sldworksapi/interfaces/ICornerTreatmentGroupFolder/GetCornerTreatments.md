---
type: method
interface: ICornerTreatmentGroupFolder
member: GetCornerTreatments
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ICornerTreatmentGroupFolder.GetCornerTreatments

Gets the corner treatments in this corner treatment group folder.

## Signature

```csharp
System.Object GetCornerTreatments()
```

## Return Value

Array of IFeatures

## Remarks

Cast the returned features to ICornerTreatmentFeatureData or call IFeature::GetDefinition.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
