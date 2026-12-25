---
type: property
interface: ISlicingData
member: Offset
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: false
---

# ISlicingData.Offset

Gets or sets the linear or radial spacing between slicing planes.

## Signature

```csharp
System.Double Offset {get; set;}
```

## Return Value

Linear spacing (meters) or radial spacing (radians) between slicing planes (see Remarks)

## Remarks

If ISlicingData::PlaneReferences specifies:
- a planar entity, then this property specifies linear spacing between slices.
- a linear entity and a point entity, then this property specifies radial spacing between slices.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [ISlicingData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISlicingData.html)
