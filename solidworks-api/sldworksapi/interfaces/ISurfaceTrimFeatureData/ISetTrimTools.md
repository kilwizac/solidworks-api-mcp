---
type: method
interface: ISurfaceTrimFeatureData
member: ISetTrimTools
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [features]
---

# ISurfaceTrimFeatureData.ISetTrimTools

Sets the trim tools for this surface trim feature.

## Signature

```csharp
void ISetTrimTools(System.Int32 Count, ref System.Object DispArr)
```

## Parameters

- `Count` (System.Int32): Number of trim tools
- `DispArr` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of trim tools of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP2, Revision Number 10.2

## See Also

- `ISurfaceTrimFeatureData.GetTrimToolsCount`
- `ISurfaceTrimFeatureData.IGetTrimTools`
- `ISurfaceTrimFeatureData.TrimTools`
