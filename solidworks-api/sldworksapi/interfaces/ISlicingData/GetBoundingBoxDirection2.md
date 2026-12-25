---
type: method
interface: ISlicingData
member: GetBoundingBoxDirection2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# ISlicingData.GetBoundingBoxDirection2

Gets bounding box direction 2 (right manipulator for linear slicing, bottom manipulator for radial slicing).

## Signature

```csharp
System.Double GetBoundingBoxDirection2()
```

## Return Value

For linear slicing:

0.0 < right manipulator < 500.0

For radial slicing:

-500.0 < bottom manipulator < 0.0

## Remarks

This method is only valid after you have pre-selected the first slicing plane.

Use these methods to get the slicing volume for including or excluding geometry for slicing:
- ISlicingData::GetBoundingBoxDirection1
- ISlicingData::GetBoundingBoxDirection2
- ISlicingData::GetBoundingBoxDirection3
- ISlicingData::GetBoundingBoxDirection4

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [ISlicingData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISlicingData.html)

## See Also

- `ISlicingData.SetBoundingBoxDirection2`
