---
type: method
interface: IRipFeatureData
member: IGetEdges
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# IRipFeatureData.IGetEdges

Gets the edges for this rip feature.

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

Call IRipFeatureData::GetEdgesCount before calling this method to get the value for EdgeCount.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `IRipFeatureData.ISetEdges`
- `IRipFeatureData.Edges`
