---
type: method
interface: IRipFeatureData
member: GetEdgesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# IRipFeatureData.GetEdgesCount

Gets the number of edges for this rip feature.

## Signature

```csharp
System.Int32 GetEdgesCount()
```

## Return Value

Number of edges

## Remarks

Call this method before calling IRipFeatureData::IGetEdges to get the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus SP1 and later

## Examples

- [IRipFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRipFeatureData.html)

## See Also

- `IRipFeatureData.ISetEdges`
- `IRipFeatureData.Edges`
