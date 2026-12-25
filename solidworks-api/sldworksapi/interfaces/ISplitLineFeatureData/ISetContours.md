---
type: method
interface: ISplitLineFeatureData
member: ISetContours
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ISplitLineFeatureData.ISetContours

Sets the selected contours for this split line feature.

## Signature

```csharp
void ISetContours(System.Int32 Count, ref System.Object Contours)
```

## Parameters

- `Count` (System.Int32): Number of contours
- `Contours` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of contours of these types:
    - Sketch contour
    - Sketch region
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.GetContoursCount`
- `ISplitLineFeatureData.IGetContours`
- `ISplitLineFeatureData.Contours`
