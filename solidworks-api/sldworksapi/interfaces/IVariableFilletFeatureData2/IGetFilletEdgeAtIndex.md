---
type: method
interface: IVariableFilletFeatureData2
member: IGetFilletEdgeAtIndex
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [features, geometry]
---

# IVariableFilletFeatureData2.IGetFilletEdgeAtIndex

Gets the fillet edge at the specified index.

## Signature

```csharp
Edge IGetFilletEdgeAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index at which fillet edge is required

## Return Value

Fillet edge

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IVariableFilletFeatureData2.GetFilletEdgeAtIndex`
- `IVariableFilletFeatureData2.FilletEdgeCount`
- `IVariableFilletFeatureData2.IGetConicRhoOrRadius`
- `IVariableFilletFeatureData2.ISetConicRhoOrRadius`
