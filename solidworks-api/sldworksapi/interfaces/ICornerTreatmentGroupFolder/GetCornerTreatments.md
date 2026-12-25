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

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

See the ICornerManagementFolder examples.
