---
type: method
interface: IPMIDatumData
member: GetDatumTarget
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IPMIDatumData.GetDatumTarget

Gets the PMI datum target.

## Signature

```csharp
System.Object GetDatumTarget()
```

## Return Value

IPMIDatumTarget

## Remarks

This method is valid only if IPMIDatumData::GetDatumType returns swPMIDatumType_e.swPMIDatumType_DatumTarget.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
