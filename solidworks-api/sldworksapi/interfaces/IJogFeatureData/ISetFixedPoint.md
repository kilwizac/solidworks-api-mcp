---
type: method
interface: IJogFeatureData
member: ISetFixedPoint
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# IJogFeatureData.ISetFixedPoint

Sets the fixed-point x, y, z coordinates for this jog feature.

## Signature

```csharp
void ISetFixedPoint(ref System.Double Point)
```

## Parameters

- `Point` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of fixed-point coordinates

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `IJogFeatureData.IGetFixedPoint`
- `IJogFeatureData.FixedPoint`
