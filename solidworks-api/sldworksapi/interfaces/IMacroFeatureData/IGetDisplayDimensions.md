---
type: method
interface: IMacroFeatureData
member: IGetDisplayDimensions
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, features]
---

# IMacroFeatureData.IGetDisplayDimensions

Gets the display dimensions for this macro feature.

## Signature

```csharp
void IGetDisplayDimensions(System.Int32 DimCount, out DisplayDimension Dims)
```

## Parameters

- `DimCount` (System.Int32): Number of display dimensions
- `Dims` (DisplayDimension):

  - in-process, unmanaged C++: Pointer to an array of display dimensions

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IMacroFeatureData::GetDisplayDimensionCount to determine the size of the array.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IMacroFeatureData.GetDisplayDimensions`
