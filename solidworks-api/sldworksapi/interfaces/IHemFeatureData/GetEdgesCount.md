---
type: method
interface: IHemFeatureData
member: GetEdgesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# IHemFeatureData.GetEdgesCount

Gets the number of edges for this hem.

## Signature

```csharp
System.Int32 GetEdgesCount()
```

## Return Value

Number of edges

## Remarks

Call this method before calling IHemFeatureData::IGetEdges.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10,1

## See Also

- `IHemFeatureData.ISetEdges`
- `IHemFeatureData.Edges`
