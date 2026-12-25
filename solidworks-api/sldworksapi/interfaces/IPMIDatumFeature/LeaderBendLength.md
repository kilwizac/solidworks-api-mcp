---
type: property
interface: IPMIDatumFeature
member: LeaderBendLength
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions, features]
readonly: false
---

# IPMIDatumFeature.LeaderBendLength

Gets the length of the unbent portion of the leader to this PMI datum.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double LeaderBendLength {get; set;}
```

## Return Value

Length of the unbent portion of the PMI datum leader

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
