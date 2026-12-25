---
type: method
interface: ISurfaceTrimFeatureData
member: IGetTrimTools
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [features]
---

# ISurfaceTrimFeatureData.IGetTrimTools

Gets the trim tools for this surface trim feature.

## Signature

```csharp
System.Object IGetTrimTools(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of trim tools

## Return Value

- in-process, unmanaged C++: Pointer to an array of trim tools of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISurfaceTrimFeatureData::GetTrimToolsCount before calling this method to get the value for Count.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP2, Revision Number 10.2

## See Also

- `ISurfaceTrimFeatureData.ISetTrimTools`
- `ISurfaceTrimFeatureData.TrimTools`
