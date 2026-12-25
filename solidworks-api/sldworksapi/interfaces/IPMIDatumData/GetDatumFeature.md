---
type: method
interface: IPMIDatumData
member: GetDatumFeature
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions, features]
---

# IPMIDatumData.GetDatumFeature

Gets the PMI datum feature.

## Signature

```csharp
System.Object GetDatumFeature()
```

## Return Value

IPMIDatumFeature

## Remarks

This method is valid only if IPMIDatumData::GetDatumType returns swPMIDatumType_e.swPMIDatumType_DatumFeature.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
