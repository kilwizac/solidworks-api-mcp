---
type: method
interface: IHemFeatureData
member: IGetEdges
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# IHemFeatureData.IGetEdges

Gets the edges for this hem.

## Signature

```csharp
System.Object IGetEdges(System.Int32 EdgeCount)
```

## Parameters

- `EdgeCount` (System.Int32): Number of edges

## Return Value

- in-process, unmanaged C++: Pointer to an array of edges of size EdgeCount

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IHemFeatureData::GetEdgesCount before calling this method.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `IHemFeatureData.ISetEdges`
- `IHemFeatureData.Edges`
